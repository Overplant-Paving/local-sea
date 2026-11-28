/* tests/v1.2-wave2.mjs — Comprehensive Playwright verification & visual evidence suite
   for Local Sea v1.2.0 ("Wave 2: Civic, Science, Finance & Audio").
   Run from tests/:  node v1.2-wave2.mjs */
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import { mkdirSync, readFileSync } from "node:fs";
import { resolve, join } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const DIST = join(ROOT, "dist");
const EV = join(ROOT, "tests", "evidence", "local-sea-v1.2");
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

async function checkMobileOverflow(page, label) {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(150);
  const delta = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check(`${label}: mobile 390px zero horizontal overflow`, delta <= 1, `delta=${delta}`);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(100);
}

async function checkCleanPage(page, errs, label) {
  const csp = await page.evaluate(() => window.__csp);
  const theme = await page.evaluate(() => document.documentElement.dataset.theme);
  check(`${label}: zero pageerrors/CSP & Abyssal dark default`,
    errs.length === 0 && csp.length === 0 && theme === "dark",
    JSON.stringify({ errs, csp, theme }));
}

/* ============================================================
   1. Hub (index.html) — 138 Tools, 10 Guides, Wave 2 Ticker, Palette
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.addInitScript(() => {
    localStorage.setItem("suite.summary.rivers", JSON.stringify({
      schema: 1, t: Date.now(), value: "1 MINOR", detail: "Potomac River", status: "danger"
    }));
    localStorage.setItem("suite.summary.networth", JSON.stringify({
      schema: 1, t: Date.now(), value: "8.5 mo", detail: "Runway", status: "ok"
    }));
  });
  await page.goto(urlOf("index.html"));
  await page.waitForTimeout(350);

  const countText = await page.textContent("#summary");
  check(`Hub: renders ${EXPECTED_TOOLS} tools and ${EXPECTED_GUIDES} guides`,
    countText.includes(String(EXPECTED_TOOLS)) && countText.includes(String(EXPECTED_GUIDES)), `summary="${countText}"`);

  const tickerTxt = (await page.textContent(".ticker-bar")).toUpperCase();
  check("Hub: Wave 2 RIVERS & RUNWAY summary items appear in ticker",
    tickerTxt.includes("1 MINOR") && tickerTxt.includes("8.5 MO"), tickerTxt.slice(0, 200));

  await page.click("#fltResource");
  await page.waitForTimeout(150);
  const guideCards = await page.locator("#cats article.card:visible").count();
  check(`Hub Option C: Guides & Resources filter shows ${EXPECTED_GUIDES} built-in guides`,
    guideCards === EXPECTED_GUIDES, `cards=${guideCards}`);
  await page.click("#fltResource");

  await page.keyboard.press("Control+k");
  await page.waitForTimeout(120);
  await page.fill("#cmdInput", "foia");
  await page.waitForTimeout(100);
  const hit1 = await page.textContent("#cmdList");
  check("Hub: Ctrl+K keyword 'foia' matches Consumer Rights Playbook", hit1.includes("Consumer Rights"), hit1.slice(0, 120));
  await page.fill("#cmdInput", "synth");
  await page.waitForTimeout(100);
  const hit2 = await page.textContent("#cmdList");
  check("Hub: Ctrl+K keyword 'synth' matches Seapunk Wave Synth 99", hit2.includes("Synth 99"), hit2.slice(0, 120));
  await page.keyboard.press("Escape");

  await checkCleanPage(page, errs, "Hub v1.2");
  await maybeShot(page, "hub-v1.2-desktop-abyssal.png");
  await page.locator("#themeBtn").click();
  await page.waitForTimeout(150);
  await maybeShot(page, "hub-v1.2-desktop-sunlit.png");
  await page.locator("#calmBtn").click();
  await page.waitForTimeout(150);
  await maybeShot(page, "hub-v1.2-desktop-calm.png");
  await page.locator("#calmBtn").click();
  await page.locator("#themeBtn").click();
  await checkMobileOverflow(page, "Hub v1.2");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(120);
  await maybeShot(page, "hub-v1.2-mobile-abyssal.png");
  await ctx.close();
}

/* ============================================================
   2. Resource Atlas — 10 Local Guides Shelf
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("resources.html"));
  await page.waitForTimeout(200);
  const txt = await page.textContent("body");
  const guideLinks = await page.locator("a[href='homeguide.html'], a[href='civicrights.html']").count();
  check("Resource Atlas: updated to 10 LOCAL GUIDES including homeguide & civicrights",
    txt.includes("10 LOCAL GUIDES") && guideLinks >= 2, `guideLinks=${guideLinks}`);
  await checkCleanPage(page, errs, "resources.html");
  await ctx.close();
}

/* ============================================================
   3. Home, Auto & Laundry Care Guide (homeguide.html)
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("homeguide.html"));
  await page.waitForTimeout(200);
  await page.locator("button:has-text('Send to Checklists')").first().click();
  await page.waitForTimeout(120);
  const sentLists = await page.evaluate(() => localStorage.getItem("suite.checklists.v1") || "");
  check("homeguide.html: Send to Checklists persists seasonal routine to suite.checklists.v1",
    sentLists.length > 20, `len=${sentLists.length}`);

  await page.click("#tabAuto");
  await page.fill("#tireCode", "225/50R17");
  await page.fill("#dotCode", "3421");
  await page.waitForTimeout(100);
  const tireOut = await page.textContent("#tireOut");
  await page.click("#tabStain");
  await page.waitForTimeout(100);
  const laundrySvgs = await page.locator("#symGrid svg").count();
  check("homeguide.html: tire sidewall/DOT decoder & 12 inline SVG laundry care icons",
    tireOut.includes("225") && tireOut.includes("2021") && laundrySvgs === 12,
    `svgs=${laundrySvgs}, tireOut=${tireOut.slice(0, 120)}`);

  await checkCleanPage(page, errs, "homeguide.html");
  await page.click("#tabAuto");
  await maybeShot(page, "homeguide-desktop.png");
  await checkMobileOverflow(page, "homeguide.html");
  await ctx.close();
}

/* ============================================================
   4. Consumer Rights & Paperwork Playbook (civicrights.html)
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("civicrights.html"));
  await page.waitForTimeout(200);
  const body = await page.textContent("body");
  check("civicrights.html: displays Not Legal Advice disclaimer", /not legal advice/i.test(body));
  await page.locator("#bureauGrid input[type='checkbox']").first().check();
  await page.waitForTimeout(100);
  const saved = await page.evaluate(() => localStorage.getItem("suite.civicrights.v1") || "");
  await page.click("#tabLetters");
  await page.fill("#ltrSender", "Jordan Avery");
  await page.fill("#ltrRecip", "Example Agency FOIA Office");
  await page.waitForTimeout(100);
  const preview = await page.textContent("#ltrPreview");
  check("civicrights.html: credit freeze persists & FOIA letter builder updates live",
    saved.length > 5 && preview.includes("Jordan Avery") && preview.includes("5 U.S.C."),
    `saved=${saved.slice(0, 60)}, preview=${preview.slice(0, 120)}`);
  await checkCleanPage(page, errs, "civicrights.html");
  await maybeShot(page, "civicrights-desktop.png");
  await checkMobileOverflow(page, "civicrights.html");
  await ctx.close();
}

/* ============================================================
   5. Net Worth & Emergency Runway (networth.html)
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.addInitScript(() => {
    localStorage.setItem("suite.networth.v1", JSON.stringify({ monthlyNeed: 4000, items: [], snapshots: [] }));
  });
  await page.goto(urlOf("networth.html"));
  await page.waitForTimeout(200);
  await page.fill("#monthlyNeed", "4000");
  await page.fill("#itName", "High-Yield Savings");
  await page.selectOption("#itCat", "cash");
  await page.fill("#itAmt", "32000");
  await page.click("#itemForm button[type='submit']");
  await page.fill("#itName", "Auto Loan");
  await page.selectOption("#itCat", "debt");
  await page.fill("#itAmt", "12000");
  await page.click("#itemForm button[type='submit']");
  await page.click("#snapBtn");
  await page.waitForTimeout(150);

  const kpi = await page.textContent("#kpiGrid");
  const sum = await page.evaluate(() => JSON.parse(localStorage.getItem("suite.summary.networth") || "null"));
  check("networth.html: computes net worth ($20,000), 8.0 mo runway, and writes Suite.summary.networth",
    kpi.includes("20,000") && kpi.includes("8.0") && sum && String(sum.value).includes("8.0"),
    JSON.stringify({ kpi: kpi.slice(0, 120), sum }));
  await checkCleanPage(page, errs, "networth.html");
  await maybeShot(page, "networth-desktop.png");
  await checkMobileOverflow(page, "networth.html");
  await ctx.close();
}

/* ============================================================
   6. Tax Estimator, Subscriptions & Med Schedule (Offline Trio)
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("taxest.html"));
  await page.waitForTimeout(200);
  await page.fill("#grossIncome", "110000");
  await page.click("#mode1099");
  await page.fill("#bizExpenses", "10000");
  await page.waitForTimeout(120);
  const kpi = await page.textContent("#kpiGrid");
  const rows = await page.locator("#breakBody tr").count();
  check("taxest.html: computes 2026 federal W-2 / 1099 quarterly estimates & bracket breakdown",
    kpi.includes("$") && rows >= 4, `rows=${rows}`);
  await checkCleanPage(page, errs, "taxest.html");
  await checkMobileOverflow(page, "taxest.html");
  await ctx.close();
}
{
  const { ctx, page, errs } = await freshPage();
  await page.addInitScript(() => {
    localStorage.setItem("suite.subscriptions.v1", JSON.stringify([]));
  });
  await page.goto(urlOf("subscriptions.html"));
  await page.waitForTimeout(200);
  await page.fill("#sName", "Cloud Storage");
  await page.fill("#sCost", "12");
  await page.selectOption("#sCycle", "monthly");
  await page.fill("#sDate", "2027-06-15");
  await page.click("#subForm button[type='submit']");
  await page.waitForTimeout(120);
  const icsHref = await page.locator("#subBody a[href*='ics.html#']").first().getAttribute("href");
  const kpi = await page.textContent("#kpiGrid");
  check("subscriptions.html: calculates burn ($144/yr) & links + .ics deep-link to ics.html#...",
    kpi.includes("144") && icsHref && icsHref.includes("ics.html#title="), `href=${icsHref}, kpi=${kpi.slice(0, 120)}`);
  await checkCleanPage(page, errs, "subscriptions.html");
  await checkMobileOverflow(page, "subscriptions.html");
  await ctx.close();
}
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("medschedule.html"));
  await page.waitForTimeout(200);
  await page.fill("#mName", "Vitamin D3");
  await page.fill("#mDose", "2000 IU");
  await page.click("#medForm button[type='submit']");
  await page.waitForTimeout(100);
  const wallet = await page.textContent("#walletSheet");
  check("medschedule.html: adds medication & populates printable wallet card",
    wallet.includes("Vitamin D3") && wallet.includes("2000 IU"), wallet.slice(0, 120));
  await checkCleanPage(page, errs, "medschedule.html");
  await checkMobileOverflow(page, "medschedule.html");
  await ctx.close();
}

/* ============================================================
   7. Chromatic Tuner & Pitch Pipe (tuner.html)
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("tuner.html"));
  await page.waitForTimeout(200);
  await page.fill("#a4Input", "432");
  await page.waitForTimeout(100);
  const hz = await page.textContent("#hzReadout");
  const pegs = await page.locator("#pegsGrid .peg-btn").count();
  await page.locator("#pegsGrid .peg-btn").first().click();
  await page.waitForTimeout(100);
  const note = await page.textContent("#noteReadout");
  check("tuner.html: A4=432 calibration updates Hz, 6 guitar pegs render & trigger reference pitch",
    hz.includes("432") && pegs === 6 && note.includes("E2"), `hz=${hz}, pegs=${pegs}, note=${note}`);
  await checkCleanPage(page, errs, "tuner.html");
  await maybeShot(page, "tuner-desktop.png");
  await checkMobileOverflow(page, "tuner.html");
  await ctx.close();
}

/* ============================================================
   8. Seapunk Wave Synth 99 (synth99.html) — Real PCM .WAV Export
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("synth99.html"));
  await page.waitForTimeout(200);
  await page.click("button[data-preset='reef']");
  await page.fill("#bankName", "Verify Groove");
  await page.click("#saveBankBtn");
  const banks = await page.evaluate(() => localStorage.getItem("suite.synth99.banks") || "");

  const dlPromise = page.waitForEvent("download", { timeout: 20000 });
  await page.click("#wavBtn");
  const dl = await dlPromise;
  const p = await dl.path();
  const buf = readFileSync(p);
  const isRiffWave = buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WAVE";
  check("synth99.html: preset + local bank saved + real offline 16-bit PCM .WAV export",
    banks.includes("Verify Groove") && dl.suggestedFilename().endsWith(".wav") && isRiffWave && buf.length > 40000,
    `file=${dl.suggestedFilename()}, bytes=${buf.length}, riff=${isRiffWave}`);
  await checkCleanPage(page, errs, "synth99.html");
  await maybeShot(page, "synth99-desktop.png");
  await checkMobileOverflow(page, "synth99.html");
  await ctx.close();
}

/* ============================================================
   9. Soil, Frost & Garden Planner (soil.html)
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.addInitScript(() => {
    localStorage.setItem("suite.location", JSON.stringify({ lat: 45.52, lon: -122.68, label: "Portland, OR" }));
  });
  await page.route("https://api.open-meteo.com/**", r => r.fulfill({
    status: 200, contentType: "application/json",
    body: JSON.stringify({
      hourly: { soil_temperature_0cm: [58], soil_temperature_6cm: [62], soil_temperature_18cm: [56], soil_moisture_0_to_1cm: [0.31] },
      daily: { temperature_2m_min: [31, 38, 42, 44, 45, 43, 41], temperature_2m_max: [62, 65, 68, 70, 69, 67, 66], precipitation_sum: [0.2, 0, 0, 0.1, 0, 0, 0], et0_fao_evapotranspiration: [0.15, 0.16, 0.18, 0.17, 0.18, 0.16, 0.15] }
    })
  }));
  await page.goto(urlOf("soil.html"));
  await page.waitForSelector("#liveKpis .kpi", { timeout: 10000 });
  const banner = await page.textContent("#liveBanner");
  const crops = await page.locator("#cropBody tr").count();
  check("soil.html: renders freeze alert, soil depth KPIs & 24-crop germination matrix",
    banner.includes("FREEZE") && crops === 24, `crops=${crops}, banner=${banner.slice(0, 80)}`);
  await checkCleanPage(page, errs, "soil.html");
  await checkMobileOverflow(page, "soil.html");
  await ctx.close();
}

/* ============================================================
   10. Local Climate Normals & 2050 (climate.html)
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.addInitScript(() => {
    localStorage.setItem("suite.location", JSON.stringify({ lat: 33.45, lon: -112.07, label: "Phoenix, AZ" }));
  });
  const mkDays = (year, hotOffset) => {
    const time = [], tmax = [], tmin = [], prcp = [];
    for (let m = 1; m <= 12; m++) {
      for (let d = 1; d <= 10; d++) {
        time.push(`${year}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`);
        const base = m >= 6 && m <= 8 ? 96 : (m === 1 || m === 12 ? 55 : 75);
        tmax.push(base + hotOffset);
        tmin.push(m === 1 ? 30 + hotOffset : 52 + hotOffset);
        prcp.push(0.1);
      }
    }
    return { daily: { time, temperature_2m_max: tmax, temperature_2m_min: tmin, precipitation_sum: prcp } };
  };
  await page.route("https://climate-api.open-meteo.com/**", r => {
    const isBase = r.request().url().includes("1971");
    const body = isBase
      ? mkDays(1985, 0)
      : { daily: {
          time: [...mkDays(2035, 3).daily.time, ...mkDays(2048, 6).daily.time],
          temperature_2m_max: [...mkDays(2035, 3).daily.temperature_2m_max, ...mkDays(2048, 6).daily.temperature_2m_max],
          temperature_2m_min: [...mkDays(2035, 3).daily.temperature_2m_min, ...mkDays(2048, 6).daily.temperature_2m_min],
          precipitation_sum: [...mkDays(2035, 3).daily.precipitation_sum, ...mkDays(2048, 6).daily.precipitation_sum]
        }};
    r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(body) });
  });
  await page.goto(urlOf("climate.html"));
  await page.waitForSelector("#summaryBody tr", { timeout: 10000 });
  const bars = await page.locator("#daysSvg rect").count();
  const paths = await page.locator("#monthSvg path").count();
  check("climate.html: renders CMIP6 decadal summary table & both SVG charts",
    bars >= 6 && paths === 2, `bars=${bars}, paths=${paths}`);
  await checkCleanPage(page, errs, "climate.html");
  await maybeShot(page, "climate-desktop.png");
  await checkMobileOverflow(page, "climate.html");
  await ctx.close();
}

/* ============================================================
   11. Stargazing & Tonight's Planets (stargaze.html)
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.addInitScript(() => {
    localStorage.setItem("suite.location", JSON.stringify({ lat: 35.19, lon: -111.65, label: "Flagstaff, AZ" }));
  });
  await page.route("https://api.open-meteo.com/**", r => r.fulfill({
    status: 200, contentType: "application/json",
    body: JSON.stringify({
      hourly: {
        time: Array.from({ length: 24 }, (_, i) => `2026-11-28T${String(i).padStart(2, "0")}:00`),
        cloud_cover: Array(24).fill(12),
        temperature_2m: Array(24).fill(45),
        dew_point_2m: Array(24).fill(28),
        wind_speed_10m: Array(24).fill(6)
      }
    })
  }));
  await page.goto(urlOf("stargaze.html"));
  await page.waitForSelector("#seeingSlot .sbar", { timeout: 10000 });
  const pRows = await page.locator("#planetBody tr").count();
  const dRows = await page.locator("#dsoBody tr").count();
  const skyDots = await page.locator("#skySvg circle").count();
  check("stargaze.html: Meeus planets (6 bodies), 20 Messier targets, polar radar & seeing bars",
    pRows === 6 && dRows === 20 && skyDots >= 3, `planets=${pRows}, dsos=${dRows}, circles=${skyDots}`);
  await checkCleanPage(page, errs, "stargaze.html");
  await maybeShot(page, "stargaze-desktop.png");
  await checkMobileOverflow(page, "stargaze.html");
  await ctx.close();
}

/* ============================================================
   12. Global Natural Events — NASA EONET (hazards.html)
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.route("https://eonet.gsfc.nasa.gov/**", r => r.fulfill({
    status: 200, contentType: "application/json",
    body: JSON.stringify({
      events: [
        { id: "EONET_1", title: "Kilauea Eruption", categories: [{ id: "volcanoes", title: "Volcanoes" }],
          sources: [{ id: "USGS", url: "https://volcanoes.usgs.gov" }],
          geometry: [{ date: "2026-11-27T00:00:00Z", type: "Point", coordinates: [-155.28, 19.41] }] },
        { id: "EONET_2", title: "Pacific Cyclone Alpha", categories: [{ id: "severeStorms", title: "Severe Storms" }],
          sources: [{ id: "NHC", url: "https://www.nhc.noaa.gov" }],
          geometry: [{ date: "2026-11-28T00:00:00Z", type: "Point", coordinates: [-130.0, 22.5] }] }
      ]
    })
  }));
  await page.goto(urlOf("hazards.html"));
  await page.waitForSelector("#eventsGrid .ev-card", { timeout: 10000 });
  const cards = await page.locator("#eventsGrid .ev-card").count();
  const mapDots = await page.locator("#worldSvg circle").count();
  check("hazards.html: plots NASA EONET events on inline SVG world map & cards",
    cards === 2 && mapDots >= 2, `cards=${cards}, dots=${mapDots}`);
  await checkCleanPage(page, errs, "hazards.html");
  await maybeShot(page, "hazards-desktop.png");
  await checkMobileOverflow(page, "hazards.html");
  await ctx.close();
}

/* ============================================================
   13. Water Quality, Papers, HomeChem, Gutenberg (Science/Culture Quartet)
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.addInitScript(() => {
    localStorage.setItem("suite.location", JSON.stringify({ lat: 38.9, lon: -77.04, label: "Washington, DC" }));
  });
  await page.route("https://www.waterqualitydata.us/data/Station/**", r => r.fulfill({
    status: 200, contentType: "application/json",
    body: JSON.stringify({
      features: [{
        geometry: { coordinates: [-77.05, 38.91] },
        properties: { MonitoringLocationIdentifier: "USGS-01646500", MonitoringLocationName: "Potomac River at Little Falls", MonitoringLocationTypeName: "Stream", OrganizationFormalName: "USGS", OrganizationIdentifier: "USGS-MD", ProviderName: "NWIS", HUCEightDigitCode: "02070008" }
      }]
    })
  }));
  await page.route("https://www.waterqualitydata.us/data/Result/**", r => r.fulfill({
    status: 200, contentType: "text/csv",
    body: "ActivityStartDate,CharacteristicName,ResultMeasureValue,ResultMeasure/MeasureUnitCode\n2026-10-15,pH,7.4,std units\n2026-10-15,Dissolved oxygen (DO),8.9,mg/l\n"
  }));
  await page.route("https://echodata.epa.gov/echo/cwa_rest_services.get_facilities**", r => r.fulfill({
    status: 200, contentType: "application/json",
    body: JSON.stringify({ Results: { QueryID: "Q123", QueryRows: "1", V3Rows: "0" } })
  }));
  await page.route("https://echodata.epa.gov/echo/cwa_rest_services.get_qid**", r => r.fulfill({
    status: 200, contentType: "application/json",
    body: JSON.stringify({ Results: { Facilities: [{ CWPName: "Blue Plains AWTP", SourceID: "DC0021199", CWPCity: "Washington", CWPState: "DC", CWPStatus: "No Violation", CWPQtrsWithNC: 0, RegistryID: "1100001" }] } })
  }));
  await page.goto(urlOf("waterquality.html"));
  await page.waitForSelector("#stationGrid .st-card", { timeout: 10000 });
  await page.click("#stationGrid .st-card button");
  await page.waitForSelector("#chemBody table", { timeout: 10000 });
  const chemTxt = await page.textContent("#chemBody");
  await page.click("#tabEcho");
  await page.waitForSelector("#echoBody tr", { timeout: 10000 });
  const echoTxt = await page.textContent("#echoBody");
  check("waterquality.html: WQP stations + CSV chemistry drawer + 2-step EPA ECHO permits",
    chemTxt.includes("Dissolved oxygen") && echoTxt.includes("Blue Plains"), `echo=${echoTxt.slice(0, 80)}`);
  await checkCleanPage(page, errs, "waterquality.html");
  await checkMobileOverflow(page, "waterquality.html");
  await ctx.close();
}

{
  const { ctx, page, errs } = await freshPage();
  await page.route("https://api.openalex.org/**", r => r.fulfill({
    status: 200, contentType: "application/json",
    body: JSON.stringify({
      results: [{
        id: "https://openalex.org/W1", display_name: "Deep-Sea Bioluminescence Ecology",
        publication_year: 2025, cited_by_count: 84, doi: "https://doi.org/10.1000/sea.1",
        open_access: { is_oa: true, oa_url: "https://example.org/sea.pdf" },
        primary_location: { source: { display_name: "Marine Biology" } },
        authorships: [{ author: { display_name: "A. Cousteau" } }],
        abstract_inverted_index: { "Ocean": [0], "light": [1], "guides": [2], "ecosystems.": [3] }
      }]
    })
  }));
  await page.goto(urlOf("papers.html"));
  await page.fill("#qInput", "bioluminescence");
  await page.click("#searchForm button[type='submit']");
  await page.waitForSelector("#resultsList .paper-card", { timeout: 10000 });
  const resTxt = await page.textContent("#resultsList");
  await page.click("#resultsList button:has-text('Save to Queue')");
  const qCount = await page.textContent("#queueCount");
  check("papers.html: OpenAlex abstract reconstruction, OA badge & reading queue",
    resTxt.includes("Ocean light guides ecosystems.") && qCount.includes("1 saved"), `q=${qCount}`);
  await checkCleanPage(page, errs, "papers.html");
  await checkMobileOverflow(page, "papers.html");
  await ctx.close();
}

{
  const { ctx, page, errs } = await freshPage();
  await page.route("https://pubchem.ncbi.nlm.nih.gov/**", r => r.fulfill({
    status: 200, contentType: "application/json",
    body: JSON.stringify({
      PropertyTable: { Properties: [{ CID: 23665760, Title: "Sodium hypochlorite", MolecularFormula: "ClNaO", MolecularWeight: "74.44", IUPACName: "sodium;hypochlorite", CanonicalSMILES: "[O-]Cl.[Na+]" }] }
    })
  }));
  await page.goto(urlOf("homechem.html"));
  await page.waitForTimeout(200);
  const ghsCount = await page.locator("#ghsGrid svg").count();
  await page.selectOption("#selF", "4");
  const nfpaF = await page.textContent("#nfpaF");
  await page.click("#chemChips button[data-c='sodium hypochlorite']");
  await page.waitForSelector("#pubResult .pubchem-box", { timeout: 10000 });
  const pubTxt = await page.textContent("#pubResult");
  check("homechem.html: 9 SVG GHS pictograms, live NFPA 704 diamond & PubChem lookup",
    ghsCount === 9 && nfpaF === "4" && pubTxt.includes("ClNaO"), `ghs=${ghsCount}, nfpaF=${nfpaF}`);
  await checkCleanPage(page, errs, "homechem.html");
  await maybeShot(page, "homechem-desktop.png");
  await checkMobileOverflow(page, "homechem.html");
  await ctx.close();
}

{
  const { ctx, page, errs } = await freshPage();
  await page.route("https://archive.org/advancedsearch.php**", r => r.fulfill({
    status: 200, contentType: "application/json",
    body: JSON.stringify({ response: { docs: [{ identifier: "20000leagues", title: "20,000 Leagues Under the Sea", creator: "Jules Verne", date: "1870", downloads: 95000 }] } })
  }));
  await page.goto(urlOf("gutenberg.html"));
  await page.waitForTimeout(200);
  const starterCount = await page.locator("#starterGrid .book-card").count();
  await page.fill("#qInput", "Jules Verne");
  await page.click("#searchForm button[type='submit']");
  await page.waitForSelector("#liveGrid .book-card", { timeout: 10000 });
  const liveTxt = await page.textContent("#liveGrid");
  check("gutenberg.html: 30-classic offline starter shelf & Internet Archive Gutenberg search",
    starterCount === 30 && liveTxt.includes("20,000 Leagues"), `starter=${starterCount}`);
  await checkCleanPage(page, errs, "gutenberg.html");
  await checkMobileOverflow(page, "gutenberg.html");
  await ctx.close();
}

/* ============================================================
   14. Upgrades: rivers.html (NOAA NWPS) & ics.html (Importer + Hash Seed)
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.addInitScript(() => {
    localStorage.setItem("suite.location", JSON.stringify({ lat: 38.95, lon: -77.12, label: "Potomac, MD" }));
  });
  await page.route("https://api.waterdata.usgs.gov/**", r => {
    const isNames = r.request().url().includes("monitoring-locations");
    const body = isNames
      ? { features: [{ properties: { id: "USGS-01646500", monitoring_location_name: "POTOMAC RIVER NEAR WASH, DC" } }] }
      : { features: [
          { geometry: { coordinates: [-77.127, 38.949] }, properties: { monitoring_location_id: "USGS-01646500", parameter_code: "00060", value: "24500", unit_of_measure: "ft3/s", time: new Date().toISOString() } },
          { geometry: { coordinates: [-77.127, 38.949] }, properties: { monitoring_location_id: "USGS-01646500", parameter_code: "00065", value: "10.4", unit_of_measure: "ft", time: new Date().toISOString() } }
        ] };
    r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(body) });
  });
  await page.route("https://api.water.noaa.gov/nwps/v1/gauges**", r => r.fulfill({
    status: 200, contentType: "application/json",
    body: JSON.stringify({ gauges: [{ lid: "BRKM2", usgsId: "01646500", status: { observed: { floodCategory: "minor", primary: 10.4, primaryUnit: "ft" }, forecast: { floodCategory: "moderate", primary: 12.1, primaryUnit: "ft" } } }] })
  }));
  await page.goto(urlOf("rivers.html"));
  await page.waitForSelector("#nearSec .flood-badge", { timeout: 10000 });
  const badgeTxt = await page.textContent("#nearSec .flood-row");
  const rSum = await page.evaluate(() => JSON.parse(localStorage.getItem("suite.summary.rivers") || "null"));
  check("rivers.html upgrade: joins NOAA NWPS flood badge/forecast & writes Suite.summary.rivers",
    badgeTxt.includes("Minor Flood") && badgeTxt.includes("12.1") && rSum && rSum.status === "danger",
    JSON.stringify({ badgeTxt, rSum }));
  await checkCleanPage(page, errs, "rivers.html");
  await ctx.close();
}

{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("ics.html") + "#title=Annual%20Domain%20Renewal&start=2027-07-15&allday=1&freq=yearly&desc=Renew%20DNS");
  await page.waitForTimeout(200);
  const preTitle = await page.inputValue("#fTitle");
  const prePreview = await page.textContent("#preview");

  const sampleIcs = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "BEGIN:VEVENT",
    "SUMMARY:Folded Reef",
    "  Conference",
    "DTSTART:20270820T140000",
    "DTEND:20270820T153000",
    "LOCATION:Hall B\\, Pier 9",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");
  await page.fill("#icsPaste", sampleIcs);
  await page.click("#parseIcsBtn");
  await page.waitForTimeout(120);
  const impText = await page.textContent("#impBody");
  await page.click("#impBody button:has-text('Load')");
  await page.waitForTimeout(100);
  const loadedTitle = await page.inputValue("#fTitle");
  check("ics.html upgrade: URL hash seed pre-fills composer & RFC 5545 .ics importer unfolds + loads into composer",
    preTitle === "Annual Domain Renewal" && prePreview.includes("FREQ=YEARLY") &&
    impText.includes("Folded Reef Conference") && impText.includes("Hall B, Pier 9") &&
    loadedTitle === "Folded Reef Conference",
    JSON.stringify({ preTitle, impText: impText.slice(0, 90), loadedTitle }));
  await checkCleanPage(page, errs, "ics.html");
  await ctx.close();
}

await browser.close();
console.log(`\nLocal Sea v1.2 Wave 2 summary: ${passed} passed, ${failures.length} failed.`);
if (failures.length) {
  console.error("FAILURES:\n" + failures.map(f => "  - " + f).join("\n"));
  process.exit(1);
}
