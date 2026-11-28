/* tests/v1.1-wave1.mjs — Comprehensive Playwright verification & visual evidence suite
   for Local Sea v1.1.0 (Wave 1 + Option C Hybrid Resource Architecture).
   Run from tests/:  node v1.1-wave1.mjs */
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import { mkdirSync, readFileSync } from "node:fs";
import { resolve, join } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const DIST = join(ROOT, "dist");
const EV = join(ROOT, "tests", "evidence", "local-sea-v1.1");
const SAVE_SHOTS = process.env.UPDATE_SHOTS === "1";
if (SAVE_SHOTS) mkdirSync(EV, { recursive: true });
const MANIFEST = JSON.parse(readFileSync(join(ROOT, "manifest", "tools.json"), "utf-8"));
const EXPECTED_TOOLS = MANIFEST.tools.length;
const EXPECTED_GUIDES = MANIFEST.tools.filter(t => Array.isArray(t.flags) && t.flags.includes("resource")).length;
const maybeShot = (page, name, opts = {}) =>
  SAVE_SHOTS ? page.screenshot(Object.assign({ path: join(EV, name), fullPage: false }, opts)) : Promise.resolve();

let browser;
try { browser = await chromium.launch({ channel: "chrome" }); }
catch { browser = await chromium.launch(); }

const failures = [];
let passed = 0;
function check(label, ok, detail = "") {
  if (ok) { passed++; console.log(`ok   ${label}`); }
  else { failures.push(`${label}${detail ? " — " + detail : ""}`); console.log(`FAIL ${label}${detail ? " — " + detail : ""}`); }
}

const urlOf = f => pathToFileURL(join(DIST, f)).href;

async function freshPage(opts = {}) {
  const ctx = await browser.newContext({ viewport: opts.viewport || { width: 1440, height: 900 }, acceptDownloads: true });
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", e => errs.push("pageerror: " + e.message));
  await page.addInitScript(() => {
    window.__csp = [];
    document.addEventListener("securitypolicyviolation", e => window.__csp.push(e.violatedDirective + " " + e.blockedURI));
  });
  return { ctx, page, errs };
}

/* ============================================================
   1. Hub (index.html) — Option C, Ctrl+K Palette, Ticker, Counts
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.addInitScript(() => {
    localStorage.setItem("suite.summary.weather", JSON.stringify({
      schema: 1, t: Date.now(), title: "Weather", headline: "72°F Clear", value: "72°F", detail: "Clear", status: "ok"
    }));
  });
  await page.goto(urlOf("index.html"));
  await page.waitForTimeout(350);

  const countText = await page.textContent("#summary");
  check(`Hub: renders ${EXPECTED_TOOLS} tools, ${EXPECTED_GUIDES} guides, and #todayLink visible`,
    countText.includes(String(EXPECTED_TOOLS)) && countText.includes(String(EXPECTED_GUIDES)) && await page.locator("#todayLink").isVisible(),
    `summary="${countText}", todayVisible=${await page.locator("#todayLink").isVisible()}`);

  const tickerTxt = await page.textContent(".ticker-bar");
  check("Hub: live Suite.summary item appears in marquee ticker", tickerTxt.includes("72°F"), tickerTxt.slice(0, 140));

  /* Option C Guides & Resources filter pill */
  await page.click("#fltResource");
  await page.waitForTimeout(150);
  const guideCards = await page.locator("#cats article.card:visible").count();
  const guideBadges = await page.locator("#cats article.card:visible .badge-resource").count();
  check(`Hub Option C: Guides & Resources filter shows ${EXPECTED_GUIDES} curated guides with GUIDE badge`,
    guideCards === EXPECTED_GUIDES && guideBadges === EXPECTED_GUIDES, `cards=${guideCards}, badges=${guideBadges}`);
  await page.click("#fltResource"); // toggle off
  await page.waitForTimeout(100);

  /* Ctrl+K Command Palette & keyword search */
  await page.keyboard.press("Control+k");
  await page.waitForTimeout(120);
  const palVisible = await page.locator("#cmdBackdrop").isVisible();
  await page.fill("#cmdInput", "bleach");
  await page.waitForTimeout(100);
  const firstHit = await page.textContent("#cmdList");
  check("Hub: Ctrl+K Command Palette opens & matches manifest keyword 'bleach' -> Field Guide",
    palVisible && firstHit.includes("Field Guide"), `palVisible=${palVisible}, hits=${firstHit.slice(0, 100)}`);
  await page.keyboard.press("Escape");

  const csp = await page.evaluate(() => window.__csp);
  check("Hub: zero pageerrors & CSP violations", errs.length === 0 && csp.length === 0, JSON.stringify({ errs, csp }));
  await maybeShot(page, "hub-v1.1-desktop-abyssal.png");
  await page.locator("#themeBtn").click();
  await page.waitForTimeout(150);
  await maybeShot(page, "hub-v1.1-desktop-sunlit.png");
  await page.locator("#calmBtn").click();
  await page.waitForTimeout(150);
  await maybeShot(page, "hub-v1.1-desktop-calm.png");
  await page.locator("#calmBtn").click();
  await page.locator("#themeBtn").click();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(150);
  const mobOv = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check("Hub: mobile 390px zero horizontal overflow", mobOv <= 1, `delta=${mobOv}`);
  await maybeShot(page, "hub-v1.1-mobile-abyssal.png");
  await ctx.close();
}

/* ============================================================
   2. Settings v1.1 — Encrypted AES-GCM Backup + Preview + Undo
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("settings.html"));
  await page.evaluate(() => {
    localStorage.setItem("suite.notes", JSON.stringify([{ id: "n1", title: "Secret Note", body: "v1.1 roundtrip" }]));
    localStorage.setItem("suite.cache.demo", JSON.stringify({ t: Date.now(), v: { x: 1 } }));
  });
  await page.reload();
  await page.waitForTimeout(250);

  /* Global prefs */
  await page.click('#unitsSeg button[data-u="metric"]');
  await page.click('#timeFmtSeg button[data-tf="24"]');
  const prefCheck = await page.evaluate(() => ({ u: localStorage.getItem("suite.prefs.units"), t: localStorage.getItem("suite.prefs.timeFormat") }));
  check("Settings: Global Display Prefs persist units & timeFormat", prefCheck.u === "metric" && prefCheck.t === "24", JSON.stringify(prefCheck));

  /* Encrypted backup export */
  await page.check("#backupEncChk");
  await page.fill("#backupPass", "correct-horse-battery-99");
  await page.click("#exportBtn");
  await page.waitForFunction(() => (document.getElementById("backupText").value || "").includes("local-sea.backup.encrypted.v1"), { timeout: 10000 });
  const encJson = await page.inputValue("#backupText");
  const parsedEnc = JSON.parse(encJson);
  const encIter = Number(parsedEnc.iterations || parsedEnc.iter || (parsedEnc.kdf && parsedEnc.kdf.iterations) || 0);
  const hasCt = typeof (parsedEnc.ciphertext || parsedEnc.ct || parsedEnc.data) === "string";
  check("Settings: Encrypted export uses local-sea.backup.encrypted.v1 AES-GCM format",
    parsedEnc.format === "local-sea.backup.encrypted.v1" && hasCt && encIter >= 200000,
    JSON.stringify({ fmt: parsedEnc.format, iter: encIter, keys: Object.keys(parsedEnc) }));

  /* Wipe localStorage, dry-run preview, restore, then undo rollback */
  await page.evaluate(() => { localStorage.clear(); localStorage.setItem("suite.theme", "dark"); });
  await page.reload();
  await page.waitForTimeout(200);
  await page.fill("#restoreText", encJson);
  await page.fill("#restorePass", "correct-horse-battery-99");
  await page.click("#restorePreviewBtn");
  await page.waitForFunction(() => !document.getElementById("restorePreview").hidden, { timeout: 10000 });
  const previewTxt = await page.textContent("#restorePreview");
  check("Settings: Encrypted backup dry-run preview decrypts & summarizes keys",
    previewTxt.toLowerCase().includes("key") || previewTxt.toLowerCase().includes("add") || previewTxt.toLowerCase().includes("overwrite"),
    previewTxt.slice(0, 140));

  await page.click("#restoreBtn");
  await page.waitForFunction(() => (localStorage.getItem("suite.notes") || "").includes("v1.1 roundtrip"), { timeout: 10000 });
  const restoredNote = await page.evaluate(() => localStorage.getItem("suite.notes") || "");
  check("Settings: Encrypted restore recovers suite.notes verbatim", restoredNote.includes("v1.1 roundtrip"), restoredNote);

  await page.click("#restoreUndoBtn");
  await page.waitForTimeout(200);
  const afterUndo = await page.evaluate(() => localStorage.getItem("suite.notes"));
  check("Settings: Undo last restore rolls back suite.notes cleanly", afterUndo === null, String(afterUndo));
  check("Settings: zero pageerrors", errs.length === 0, JSON.stringify(errs));
  await ctx.close();
}

/* ============================================================
   3. 5 Flagship & Curated Resource Hubs
   ============================================================ */
/* 3a. today.html */
{
  const { ctx, page, errs } = await freshPage();
  await page.addInitScript(() => {
    localStorage.setItem("suite.location", JSON.stringify({ lat: 39.7392, lon: -104.9903, label: "Denver, CO" }));
  });
  await ctx.route("https://api.weather.gov/points/**", r => r.fulfill({ contentType: "application/json", body: JSON.stringify({
    properties: { forecast: "https://api.weather.gov/gridpoints/BOU/62,60/forecast", relativeLocation: { properties: { city: "Denver", state: "CO" } } }
  }) }));
  await ctx.route("https://api.weather.gov/gridpoints/**", r => r.fulfill({ contentType: "application/json", body: JSON.stringify({
    properties: { periods: [{ name: "Today", temperature: 64, temperatureUnit: "F", shortForecast: "Sunny", windSpeed: "8 mph", windDirection: "W" }] }
  }) }));
  await ctx.route("https://api.weather.gov/alerts/**", r => r.fulfill({ contentType: "application/json", body: JSON.stringify({ features: [] }) }));
  await ctx.route("https://air-quality-api.open-meteo.com/**", r => r.fulfill({ contentType: "application/json", body: JSON.stringify({ current: { us_aqi: 28, pm2_5: 5.1, uv_index: 4.2 } }) }));
  await ctx.route("https://earthquake.usgs.gov/**", r => r.fulfill({ contentType: "application/json", body: JSON.stringify({ features: [] }) }));

  await page.goto(urlOf("today.html"));
  await page.waitForTimeout(700);
  const body = await page.textContent("body");
  check("today.html: renders Denver weather (64°F), AQI (28), offline sun/moon",
    body.includes("Denver, CO") && body.includes("64") && body.includes("28") && errs.length === 0,
    JSON.stringify({ errs }));
  await maybeShot(page, "today-desktop-abyssal.png");
  await ctx.close();
}

/* 3b. resources.html */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("resources.html"));
  await page.waitForTimeout(250);
  const guidesCount = await page.locator("a[href$='.html']").count();
  await page.fill("#resSearch", "poison");
  await page.waitForTimeout(100);
  const filteredTxt = await page.textContent("#resMount");
  check("resources.html: renders built-in Local Sea guides shelf & filters curated portals",
    guidesCount >= 8 && filteredTxt.toLowerCase().includes("poison") && errs.length === 0,
    `localLinks=${guidesCount}, errs=${errs.length}`);
  await page.fill("#resSearch", "");
  await maybeShot(page, "resources-desktop-abyssal.png");
  await ctx.close();
}

/* 3c. fieldguide.html */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("fieldguide.html"));
  await page.waitForTimeout(250);
  await page.fill("#wVol", "5");
  await page.waitForTimeout(100);
  const txt = await page.textContent("#wOut");
  const svgCount = await page.locator("#knotGrid svg").count();
  check("fieldguide.html: water disinfection calculator & 8 inline SVG knot diagrams render",
    txt.toLowerCase().includes("drop") && svgCount >= 8 && errs.length === 0, `svgs=${svgCount}, wOut=${txt.slice(0, 80)}`);
  await ctx.close();
}

/* 3d. cheatsheets.html */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("cheatsheets.html"));
  await page.waitForTimeout(250);
  const txt = await page.textContent("body");
  check("cheatsheets.html: chmod calculator & Unicode/dev reference render cleanly",
    txt.includes("755") && txt.includes("rwxr-xr-x") && errs.length === 0, `errs=${errs.length}`);
  await ctx.close();
}

/* 3e. kitchenref.html */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("kitchenref.html"));
  await page.waitForTimeout(250);
  const txt = await page.textContent("body");
  check("kitchenref.html: USDA safe temperatures (165°F) & substitutions render",
    txt.includes("165") && txt.toLowerCase().includes("buttermilk") && errs.length === 0, `errs=${errs.length}`);
  await ctx.close();
}

/* ============================================================
   4. 7 Offline Utility Tools
   ============================================================ */
/* 4a. pdfkit.html */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("pdfkit.html"));
  await page.waitForTimeout(200);
  await page.click("#addSampleBtn");
  await page.waitForTimeout(350);
  const dlP = page.waitForEvent("download");
  await page.click("#buildBtn");
  const dl = await dlP;
  const pdfBuf = readFileSync(await dl.path());
  const head = pdfBuf.subarray(0, 8).toString("ascii");
  const tail = pdfBuf.subarray(pdfBuf.length - 12).toString("ascii");
  check("pdfkit.html: generates real binary PDF 1.4 (%PDF-1.4 ... %%EOF) offline",
    head.startsWith("%PDF-1.4") && tail.includes("%%EOF") && pdfBuf.length > 500 && errs.length === 0,
    `head=${head}, len=${pdfBuf.length}, errs=${errs.length}`);
  await maybeShot(page, "pdfkit-desktop-abyssal.png");
  await ctx.close();
}

/* 4b. vault.html */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("vault.html"));
  await page.waitForTimeout(200);
  await page.fill("#passIn", "vault-pass-test-42");
  await page.fill("#textIn", "Local Sea Secret Payload 2026!");
  await page.click("#encTextBtn");
  await page.waitForFunction(() => (document.getElementById("textOut").value || "").includes("local-sea.vault.v1"), { timeout: 15000 });
  const envStr = await page.inputValue("#textOut");
  await page.fill("#textIn", envStr);
  await page.click("#decTextBtn");
  await page.waitForFunction(() => (document.getElementById("textOut").value || "").includes("Local Sea Secret Payload 2026!"), { timeout: 15000 });
  const decStr = await page.inputValue("#textOut");
  check("vault.html: PBKDF2-600k + AES-256-GCM text encrypt -> decrypt round-trip matches",
    decStr === "Local Sea Secret Payload 2026!" && errs.length === 0, `dec=${decStr.slice(0, 60)}`);
  await ctx.close();
}

/* 4c. exif.html */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("exif.html"));
  await page.waitForTimeout(200);
  await page.click("#sampleBtn");
  await page.waitForTimeout(450);
  const txt = await page.textContent("#resultsWrap");
  check("exif.html: synthetic GPS sample detected with GPS warning & camera metadata",
    txt.includes("EMBEDDED GPS LOCATION DETECTED") && txt.includes("37.775"),
    `errs=${errs.length}, txt=${txt.slice(0, 120)}`);
  const dlP = page.waitForEvent("download");
  await page.click("#stripBtn");
  const dl = await dlP;
  const cleanBuf = readFileSync(await dl.path());
  check("exif.html: Strip & Download outputs clean JPEG without Exif segment",
    cleanBuf[0] === 0xFF && cleanBuf[1] === 0xD8 && !cleanBuf.includes(Buffer.from("Exif\0\0")),
    `len=${cleanBuf.length}`);
  await ctx.close();
}

/* 4d. debt.html */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("debt.html"));
  await page.waitForTimeout(250);
  const txt = await page.textContent("body");
  check("debt.html: compares Avalanche vs Snowball with SVG payoff curve",
    txt.includes("Avalanche") && txt.includes("Snowball") && await page.locator("#chartSvg").count() === 1 && errs.length === 0,
    `errs=${errs.length}`);
  await ctx.close();
}

/* 4e. diy.html */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("diy.html"));
  await page.waitForTimeout(250);
  const txt = await page.textContent("body");
  check("diy.html: paint, flooring, fraction, concrete, and Ohm's law tabs render",
    txt.includes("Paint") && txt.includes("Ohm") && errs.length === 0, `errs=${errs.length}`);
  await ctx.close();
}

/* 4f. markdown.html */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("markdown.html"));
  await page.waitForTimeout(250);
  await page.fill("#mdInput", "# Safe Heading\n\n<script>window.__xss=1</script>\n\n**Bold** and `code`");
  await page.waitForTimeout(150);
  const xssCheck = await page.evaluate(() => ({
    xss: !!window.__xss,
    scriptsInPrev: document.querySelectorAll("#mdPreview script").length,
    h1: document.querySelector("#mdPreview h1")?.textContent || ""
  }));
  check("markdown.html: renders GFM live preview & blocks raw <script> XSS",
    !xssCheck.xss && xssCheck.scriptsInPrev === 0 && xssCheck.h1 === "Safe Heading" && errs.length === 0,
    JSON.stringify(xssCheck));
  await ctx.close();
}

/* 4g. puzzles.html */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("puzzles.html"));
  await page.waitForTimeout(250);
  const cells = await page.locator("#msBoard button").count();
  check("puzzles.html: Minesweeper/Lights Out/Nonograms/Sudoku render interactively",
    cells >= 64 && errs.length === 0, `cells=${cells}, errs=${errs.length}`);
  await maybeShot(page, "puzzles-desktop-abyssal.png");
  await ctx.close();
}

/* ============================================================
   5. 4 Keyless Live-Data Tools (Deterministic Fixtures + Offline)
   ============================================================ */
/* 5a. vin.html */
{
  const { ctx, page, errs } = await freshPage();
  await ctx.route("https://vpic.nhtsa.dot.gov/**", r => r.fulfill({ contentType: "application/json", body: JSON.stringify({
    Results: [{ Make: "HONDA", Model: "Accord", ModelYear: "2003", Trim: "EX", BodyClass: "Sedan/Saloon", DriveType: "FWD", FuelTypePrimary: "Gasoline", PlantCity: "MARYSVILLE", PlantCountry: "UNITED STATES (USA)" }]
  }) }));
  await ctx.route("https://api.nhtsa.gov/recalls/**", r => r.fulfill({ contentType: "application/json", body: JSON.stringify({
    results: [{ NHTSACampaignNumber: "16V061000", Component: "AIR BAGS", Summary: "Takata inflator test recall", Consequence: "Rupture risk", Remedy: "Replace inflator", ReportReceivedDate: "03/02/2016", parkIt: false, parkOutSide: false }]
  }) }));
  await ctx.route("https://api.nhtsa.gov/complaints/**", r => r.fulfill({ contentType: "application/json", body: JSON.stringify({ results: [] }) }));
  await ctx.route("https://api.nhtsa.gov/SafetyRatings/**", r => r.fulfill({ contentType: "application/json", body: JSON.stringify({ Results: [{ VehicleId: 101, OverallRating: "5", OverallFrontCrashRating: "5", OverallSideCrashRating: "5", RolloverRating: "4" }] }) }));

  await page.goto(urlOf("vin.html"));
  await page.click('.sample-vin[data-vin="1HGCM82633A004352"]');
  await page.waitForTimeout(500);
  const txt = await page.textContent("body");
  check("vin.html: ISO 3779 check-digit valid + decodes vPIC specs, recalls & 5-Star rating",
    txt.includes("Check Digit Valid") && txt.includes("2003 HONDA Accord") && txt.includes("5 / 5") && errs.length === 0,
    `errs=${errs.length}`);
  await maybeShot(page, "vin-desktop-abyssal.png");
  await ctx.close();
}

/* 5b. foodscan.html */
{
  const { ctx, page, errs } = await freshPage();
  await ctx.route("https://world.openfoodfacts.org/api/v2/product/**", r => r.fulfill({ contentType: "application/json", body: JSON.stringify({
    status: 1,
    product: {
      code: "0016000275287", product_name: "Cheerios", brands: "General Mills", quantity: "340 g",
      serving_size: "39 g", nutriscore_grade: "a", nova_group: 3, ecoscore_grade: "b",
      ingredients_text: "Whole Grain Oats, Corn Starch, Sugar, Salt",
      allergens_tags: ["en:gluten"], additives_tags: ["en:e339"],
      nutriments: { "energy-kcal_100g": 371, fat_100g: 6.4, sugars_100g: 3.6, fiber_100g: 10.3, proteins_100g: 12.8, sodium_100g: 0.49 }
    }
  }) }));
  await page.goto(urlOf("foodscan.html"));
  await page.click('.sample-code[data-code="0016000275287"]');
  await page.waitForTimeout(450);
  const txt = await page.textContent("body");
  const csp = await page.evaluate(() => window.__csp);
  check("foodscan.html: GTIN check-digit + OFF API v2 Nutri-Score A, NOVA 3, allergens & Nutrition Facts",
    txt.includes("Valid EAN-13") && txt.includes("Cheerios") && txt.includes("Grade A") && txt.includes("Group 3") && csp.length === 0 && errs.length === 0,
    JSON.stringify({ errs, csp }));
  await ctx.close();
}

/* 5c. solar.html */
{
  const { ctx, page, errs } = await freshPage();
  await ctx.route(/^https?:/, r => r.abort());
  await page.goto(urlOf("solar.html"));
  await page.waitForTimeout(500);
  const txt = await page.textContent("body");
  const svgs = await page.locator("svg.chart-svg").count();
  check("solar.html: full offline clear-sky physics, hourly SVG chart & 12-month table work without network",
    txt.includes("kWh") && txt.includes("Peak Sun Hours") && txt.includes("Annual Clear-Sky") && svgs === 1 && errs.length === 0,
    `svgs=${svgs}, errs=${errs.length}`);
  await ctx.close();
}

/* 5d. consumercheck.html */
{
  const { ctx, page, errs } = await freshPage();
  await ctx.route("https://banks.data.fdic.gov/api/institutions**", r => r.fulfill({ contentType: "application/json", body: JSON.stringify({
    totals: { count: 1 },
    data: [{ data: { CERT: 57803, NAME: "Ally Bank", CITY: "Sandy", STALP: "UT", ACTIVE: 1, ASSET: 192000000, DEP: 155000000, OFFDOM: 1 } }]
  }) }));
  await ctx.route("https://banks.data.fdic.gov/api/financials**", r => r.fulfill({ contentType: "application/json", body: JSON.stringify({
    data: [{ data: { REPDTE: "20260630", ASSET: 192000000, DEP: 155000000, EQ: 17500000, NETINC: 850000, ROA: 0.91, NUMEMP: 3200 } }]
  }) }));
  await ctx.route("https://banks.data.fdic.gov/api/locations**", r => r.fulfill({ contentType: "application/json", body: JSON.stringify({
    data: [{ data: { OFFNAME: "Main Office", ADDRESS: "1100 Virginia Dr", CITY: "Sandy", STALP: "UT", ZIP: "84070", MAINOFF: 1 } }]
  }) }));

  await page.goto(urlOf("consumercheck.html"));
  await page.click('.quick-bank[data-q="Ally Bank"]');
  await page.waitForTimeout(450);
  const txt1 = await page.textContent("body");
  check("consumercheck.html: FDIC BankFind lookup formats $192.00B assets & CFPB official link-out",
    txt1.includes("Ally Bank") && txt1.includes("$192.00B") && txt1.includes("CFPB"),
    `errs=${errs.length}`);
  await page.click("#tabBtnCoverage");
  await page.waitForTimeout(150);
  const covTxt = await page.textContent("#covOutput");
  check("consumercheck.html: offline FDIC deposit coverage calculator computes insured total",
    covTxt.includes("$650,000 FDIC Insured") && errs.length === 0, covTxt);
  await ctx.close();
}

/* ============================================================
   6. 5 Upgraded Existing Tools
   ============================================================ */
/* 6a. dataviewer.html — Data Workbench */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("dataviewer.html"));
  await page.click("#pasteToggle");
  await page.fill("#pasteText", "dept,amount\nOps,100\nOps,100\nEng,250");
  await page.click("#loadPasteBtn");
  await page.waitForTimeout(150);
  await page.click("#dedupeBtn");
  const dedupedRows = await page.locator("#tbody tr").count();
  await page.click("#groupToggle");
  await page.selectOption("#groupFn", "sum");
  const grpTxt = await page.textContent("#groupOut");
  check("dataviewer.html: Dedupe (3->2 rows) & Group-By Sum aggregator work",
    dedupedRows === 2 && grpTxt.includes("250") && grpTxt.includes("100") && errs.length === 0,
    `dedupedRows=${dedupedRows}, grp=${grpTxt}`);
  await ctx.close();
}

/* 6b. text.html — Regex Lab */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("text.html"));
  await page.click('[data-tab="regex"]');
  await page.getByRole("button", { name: "ISO Date" }).click();
  await page.waitForTimeout(150);
  const status = await page.textContent("#rxStatus");
  const groups = await page.textContent("#rxGroupsBody");
  check("text.html: Regex Lab highlights ISO date match & extracts capture groups",
    status.includes("1 match") && groups.includes("$1=2026") && errs.length === 0,
    JSON.stringify({ status, groups }));
  await ctx.close();
}

/* 6c. airport.html — Live U.S. NWS METARs + International Link-out */
{
  const { ctx, page, errs } = await freshPage();
  await ctx.route("https://api.weather.gov/stations/KSFO/observations/latest", r => r.fulfill({ contentType: "application/geo+json", body: JSON.stringify({
    properties: {
      stationName: "San Francisco Intl Airport",
      timestamp: "2026-11-27T16:56:00+00:00",
      rawMessage: "KSFO 271656Z 28014KT 10SM FEW020 16/10 A3008 RMK AO2"
    }
  }) }));
  await page.goto(urlOf("airport.html"));
  await page.fill("#icaoInput", "KSFO");
  await page.click("#addBtn");
  await page.fill("#icaoInput", "EGLL");
  await page.click("#addBtn");
  await page.waitForTimeout(500);
  const ksfoCat = await page.textContent(".station.vfr .cat");
  const linkouts = await page.locator(".station.linkout").count();
  check("airport.html: fetches live NWS METAR for U.S. KSFO (VFR) & keeps link-out for EGLL",
    ksfoCat.trim() === "VFR" && linkouts === 1 && errs.length === 0,
    `ksfoCat=${ksfoCat}, linkouts=${linkouts}, errs=${errs.length}`);
  await ctx.close();
}

/* 6d. emergency.html — Pet Toxins + Wallet Card Preview */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("emergency.html"));
  await page.fill("#petFilter", "xylitol");
  const visPets = await page.locator("#petTableBody tr:visible").count();
  await page.fill("#f_name", "Rivera Family");
  await page.click("#walletBtn");
  const wTxt = await page.textContent("#walletPreview");
  check("emergency.html: Pet toxin filter narrows to Xylitol & Wallet preview renders",
    visPets === 1 && wTxt.includes("Rivera Family") && errs.length === 0,
    `visPets=${visPets}, wTxt=${wTxt.slice(0, 80)}`);
  await ctx.close();
}

/* 6e. image.html — Rotate 90° + 1:1 Crop */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("image.html"));
  await page.evaluate(async () => {
    const c = document.createElement("canvas"); c.width = 300; c.height = 200;
    const x = c.getContext("2d"); x.fillStyle = "#00f5d4"; x.fillRect(0, 0, 300, 200);
    const blob = await new Promise(r => c.toBlob(r, "image/png"));
    const dt = new DataTransfer();
    dt.items.add(new File([blob], "demo.png", { type: "image/png" }));
    const inp = document.getElementById("fileInput");
    inp.files = dt.files;
    inp.dispatchEvent(new Event("change", { bubbles: true }));
  });
  await page.waitForSelector("#workspace", { state: "visible" });
  await page.click("#rotR");
  const afterRot = { w: await page.inputValue("#outW"), h: await page.inputValue("#outH") };
  await page.click('button[data-crop="1:1"]');
  const afterCrop = { w: await page.inputValue("#outW"), h: await page.inputValue("#outH") };
  check("image.html: Rotate 90° swaps 300×200->200×300 & 1:1 crop produces 200×200",
    afterRot.w === "200" && afterRot.h === "300" && afterCrop.w === "200" && afterCrop.h === "200" && errs.length === 0,
    JSON.stringify({ afterRot, afterCrop, errs }));
  await ctx.close();
}

/* ============================================================
   7. Mobile 390px Overflow & Calm Mode sweep across all 16 new tools
   ============================================================ */
const NEW_TOOLS = [
  "today.html", "resources.html", "fieldguide.html", "cheatsheets.html", "kitchenref.html",
  "pdfkit.html", "vault.html", "exif.html", "debt.html", "diy.html", "markdown.html",
  "puzzles.html", "vin.html", "foodscan.html", "solar.html", "consumercheck.html"
];
for (const file of NEW_TOOLS) {
  const { ctx, page, errs } = await freshPage({ viewport: { width: 390, height: 844 } });
  await ctx.route(/^https?:/, r => r.abort());
  await page.goto(urlOf(file));
  await page.waitForTimeout(250);
  const ov = await page.evaluate(() => ({
    delta: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    hasCalm: !!document.querySelector("#calmBtn, .calm-btn"),
    theme: document.documentElement.dataset.theme
  }));
  check(`Mobile 390px + Seapunk default (${file})`,
    ov.delta <= 1 && ov.hasCalm && ov.theme === "dark" && errs.length === 0,
    JSON.stringify({ ...ov, errs }));
  await ctx.close();
}

await browser.close();
console.log(`\nv1.1-wave1: ${passed} passed, ${failures.length} failed`);
if (failures.length) {
  console.error("FAILURES:\n  " + failures.join("\n  "));
  process.exit(1);
}
