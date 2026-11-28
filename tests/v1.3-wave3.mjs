/* tests/v1.3-wave3.mjs — Comprehensive Playwright verification & visual evidence suite
   for Local Sea v1.3.0 ("Wave 3: Specialist Workbenches & Craft").
   Run from repo root:  node tests/v1.3-wave3.mjs
   With screenshots:    UPDATE_SHOTS=1 node tests/v1.3-wave3.mjs */
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import { mkdirSync, readFileSync } from "node:fs";
import { resolve, join } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const DIST = join(ROOT, "dist");
const EV = join(ROOT, "tests", "evidence", "local-sea-v1.3");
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
  await page.waitForTimeout(120);
  const delta = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check(`${label}: mobile 390px zero horizontal overflow`, delta <= 1, `delta=${delta}`);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(80);
}

async function checkCleanPage(page, errs, label) {
  const csp = await page.evaluate(() => window.__csp);
  const theme = await page.evaluate(() => document.documentElement.dataset.theme);
  check(`${label}: zero pageerrors/CSP & Abyssal dark default`,
    errs.length === 0 && csp.length === 0 && theme === "dark",
    JSON.stringify({ errs, csp, theme }));
}

/* ============================================================
   1. Hub (index.html) — 158 Tools, 10 Guides, Ctrl+K Wave 3
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("index.html"));
  await page.waitForTimeout(300);

  const countText = await page.textContent("#summary");
  check(`Hub v1.3: renders ${EXPECTED_TOOLS} tools and ${EXPECTED_GUIDES} guides`,
    countText.includes(String(EXPECTED_TOOLS)) && countText.includes(String(EXPECTED_GUIDES)), `summary="${countText}"`);

  await page.keyboard.press("Control+k");
  await page.waitForTimeout(100);
  await page.fill("#cmdInput", "sourdough");
  await page.waitForTimeout(80);
  const hit1 = await page.textContent("#cmdList");
  check("Hub v1.3: Ctrl+K 'sourdough' matches Sourdough Workbench", hit1.includes("Sourdough"), hit1.slice(0, 120));

  await page.fill("#cmdInput", "gbif");
  await page.waitForTimeout(80);
  const hit2 = await page.textContent("#cmdList");
  check("Hub v1.3: Ctrl+K 'gbif' matches Local Biodiversity Explorer", hit2.includes("Biodiversity"), hit2.slice(0, 120));

  await page.fill("#cmdInput", "subnet");
  await page.waitForTimeout(80);
  const hit3 = await page.textContent("#cmdList");
  check("Hub v1.3: Ctrl+K 'subnet' matches IPv4/IPv6 Subnet Workbench", hit3.includes("Subnet"), hit3.slice(0, 120));
  await page.keyboard.press("Escape");

  await checkCleanPage(page, errs, "Hub v1.3");
  await maybeShot(page, "hub-v1.3-desktop-abyssal.png");
  await page.locator("#themeBtn").click();
  await page.waitForTimeout(120);
  await maybeShot(page, "hub-v1.3-desktop-sunlit.png");
  await page.locator("#calmBtn").click();
  await page.waitForTimeout(120);
  await maybeShot(page, "hub-v1.3-desktop-calm.png");
  await page.locator("#calmBtn").click();
  await page.locator("#themeBtn").click();
  await checkMobileOverflow(page, "Hub v1.3");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(100);
  await maybeShot(page, "hub-v1.3-mobile-abyssal.png");
  await ctx.close();
}

/* ============================================================
   2. biodiversity.html — Mocked GBIF Search + Local + Life List
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.addInitScript(() => {
    localStorage.setItem("suite.location", JSON.stringify({ lat: 34.0522, lon: -118.2437, label: "Los Angeles, CA" }));
  });
  await page.route("https://api.gbif.org/v1/species/search**", route => route.fulfill({
    status: 200, contentType: "application/json",
    body: JSON.stringify({
      results: [{
        key: 5133088, canonicalName: "Danaus plexippus", scientificName: "Danaus plexippus (Linnaeus, 1758)",
        rank: "SPECIES", kingdom: "Animalia", phylum: "Arthropoda", class: "Insecta", order: "Lepidoptera", family: "Nymphalidae",
        taxonomicStatus: "ACCEPTED", vernacularNames: [{ vernacularName: "Monarch Butterfly", language: "eng" }]
      }]
    })
  }));
  await page.route("https://api.gbif.org/v1/occurrence/search**", route => route.fulfill({
    status: 200, contentType: "application/json",
    body: JSON.stringify({
      count: 1, results: [{
        key: 999111, species: "Calypte anna", scientificName: "Calypte anna", kingdom: "Animalia",
        family: "Trochilidae", basisOfRecord: "HUMAN_OBSERVATION", eventDate: "2026-11-20",
        decimalLatitude: 34.06, decimalLongitude: -118.25, stateProvince: "California"
      }]
    })
  }));
  await page.goto(urlOf("biodiversity.html"));
  await page.fill("#spQuery", "Monarch");
  await page.click("#spForm button[type=submit]");
  await page.waitForTimeout(250);
  const spTxt = await page.textContent("#spGrid");
  check("biodiversity: mocked GBIF Backbone search renders Danaus plexippus", spTxt.includes("Danaus plexippus"), spTxt.slice(0, 120));

  await maybeShot(page, "biodiversity-desktop.png");
  await page.click("#tabLocal");
  await page.click("#loadLocalBtn");
  await page.waitForTimeout(250);
  const occTxt = await page.textContent("#occGrid");
  check("biodiversity: mocked nearby GBIF occurrence renders Calypte anna", occTxt.includes("Calypte anna"), occTxt.slice(0, 120));

  await page.click("#tabList");
  await page.fill("#logName", "Danaus plexippus");
  await page.fill("#logNotes", "Milkweed patch");
  await page.click("#logForm button[type=submit]");
  const listTxt = await page.textContent("#listBody");
  check("biodiversity: offline Field Life List logs & persists species", listTxt.includes("Danaus plexippus") && listTxt.includes("Milkweed patch"), listTxt.slice(0, 120));

  await checkCleanPage(page, errs, "biodiversity");
  await checkMobileOverflow(page, "biodiversity");
  await ctx.close();
}

/* ============================================================
   3. solarsystem.html — Paused Orrery, Light-Time & Weight/Age
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("solarsystem.html"));
  await page.waitForTimeout(150);
  const btnTxt = await page.textContent("#playBtn");
  const svgCircles = await page.locator("#orrerySvg circle").count();
  const distTxt = await page.textContent("#distBody");
  const scaleTxt = await page.textContent("#scaleBody");
  check("solarsystem: paused by default, SVG orrery + distances + weight/age rendered",
    /animate/i.test(btnTxt) && svgCircles >= 9 && distTxt.includes("Mars") && distTxt.includes("min") && scaleTxt.includes("Jupiter"),
    `btn=${btnTxt} circles=${svgCircles}`);
  await maybeShot(page, "solarsystem-desktop.png");
  await checkCleanPage(page, errs, "solarsystem");
  await checkMobileOverflow(page, "solarsystem");
  await ctx.close();
}

/* ============================================================
   4. chemistry.html — Molar Mass, Molarity, Gas Law, Buffer pH
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("chemistry.html"));
  await page.fill("#formulaIn", "CuSO4·5H2O");
  await page.waitForTimeout(100);
  const mTxt = await page.textContent("#molarOut");
  const gTxt = await page.textContent("#gasOut");
  const pTxt = await page.textContent("#phOut");
  check("chemistry: parses hydrate CuSO4·5H2O (~249.68 g/mol) + Ideal Gas + Buffer pH",
    mTxt.includes("249.6") && gTxt.includes("1.0002 atm") && pTxt.includes("4.94"),
    `m=${mTxt} g=${gTxt} ph=${pTxt}`);
  await maybeShot(page, "chemistry-desktop.png");
  await checkCleanPage(page, errs, "chemistry");
  await checkMobileOverflow(page, "chemistry");
  await ctx.close();
}

/* ============================================================
   5. compass.html — Solar Rose, Declination, Pace & Naismith
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.addInitScript(() => {
    localStorage.setItem("suite.location", JSON.stringify({ lat: 39.7392, lon: -104.9903, label: "Denver, CO" }));
  });
  await page.goto(urlOf("compass.html"));
  await page.waitForTimeout(120);
  const svgCount = await page.locator("#roseSvg line, #roseSvg circle").count();
  const bTxt = await page.textContent("#bearingOut");
  const tTxt = await page.textContent("#trailOut");
  check("compass: SVG rose, True↔Magnetic bearing & Naismith trail time render",
    svgCount >= 5 && bTxt.includes("Magnetic Bearing") && tTxt.includes("estimated moving time"),
    `svg=${svgCount} b=${bTxt.slice(0, 60)} t=${tTxt.slice(0, 60)}`);
  await checkCleanPage(page, errs, "compass");
  await checkMobileOverflow(page, "compass");
  await ctx.close();
}

/* ============================================================
   6. packweight.html — Base / Worn / Consumables + Unit Toggle
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("packweight.html"));
  await page.waitForTimeout(120);
  const kpiBefore = await page.textContent("#kpiGrid");
  await page.click("#unitBtn");
  const kpiAfter = await page.textContent("#kpiGrid");
  await page.fill("#gName", "Titanium Mug");
  await page.fill("#gWt", "55");
  await page.click("#gearForm button[type=submit]");
  const bodyTxt = await page.textContent("#gearBody");
  check("packweight: separates Base/Worn/Consumables, toggles units & adds gear",
    kpiBefore.includes("Base Weight") && kpiBefore !== kpiAfter && bodyTxt.includes("Titanium Mug"),
    `kpi=${kpiBefore.slice(0, 80)}`);
  await maybeShot(page, "packweight-desktop.png");
  await checkCleanPage(page, errs, "packweight");
  await checkMobileOverflow(page, "packweight");
  await ctx.close();
}

/* ============================================================
   7. evtrip.html — Charge Session, EV vs Gas, Cold Derating
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("evtrip.html"));
  await page.waitForTimeout(120);
  const kpi = await page.textContent("#kpiGrid");
  const gas = await page.textContent("#gasCompOut");
  const trip = await page.textContent("#tripOut");
  check("evtrip: computes charging session, annual EV vs Gas savings & road-trip stops",
    kpi.includes("kWh") && gas.includes("$") && trip.includes("stop"),
    `kpi=${kpi.slice(0, 80)}`);
  await checkCleanPage(page, errs, "evtrip");
  await checkMobileOverflow(page, "evtrip");
  await ctx.close();
}

/* ============================================================
   8. stats.html — Descriptive Stats, OLS Regression & A/B Z-Test
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("stats.html"));
  await page.waitForTimeout(120);
  const dTxt = await page.textContent("#descGrid");
  const rTxt = await page.textContent("#regOut");
  const abTxt = await page.textContent("#abOut");
  const histRects = await page.locator("#histSvg rect").count();
  const scatDots = await page.locator("#scatSvg circle").count();
  check("stats: descriptive KPIs, histogram SVG, OLS R² scatter & A/B z-test render",
    dTxt.includes("Mean") && rTxt.includes("R²") && abTxt.includes("p-value =") && histRects >= 3 && scatDots >= 3,
    `hist=${histRects} scat=${scatDots} r=${rTxt.slice(0, 50)}`);
  await maybeShot(page, "stats-desktop.png");
  await checkCleanPage(page, errs, "stats");
  await checkMobileOverflow(page, "stats");
  await ctx.close();
}

/* ============================================================
   9. morse.html — Bidirectional ITU + Offline 16-bit PCM .WAV
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("morse.html"));
  await page.fill("#plainIn", "SOS");
  await page.waitForTimeout(80);
  const morseVal = await page.inputValue("#morseIn");
  check("morse: encodes SOS to '... --- ...'", morseVal.trim() === "... --- ...", `got="${morseVal}"`);

  const dlPromise = page.waitForEvent("download");
  await page.click("#wavBtn");
  const dl = await dlPromise;
  const p = await dl.path();
  const buf = readFileSync(p);
  const riff = buf.subarray(0, 4).toString("ascii");
  const wave = buf.subarray(8, 12).toString("ascii");
  check("morse: exports valid offline 16-bit PCM .WAV (RIFF/WAVE)",
    riff === "RIFF" && wave === "WAVE" && buf.length > 1000, `hdr=${riff}/${wave} bytes=${buf.length}`);
  await maybeShot(page, "morse-desktop.png");
  await checkCleanPage(page, errs, "morse");
  await checkMobileOverflow(page, "morse");
  await ctx.close();
}

/* ============================================================
   10. sourdough.html — True Hydration, DDT & Backward Schedule
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("sourdough.html"));
  await page.waitForTimeout(120);
  const fTxt = await page.textContent("#formulaBody");
  const ddt = await page.textContent("#ddtOut");
  const sched = await page.textContent("#schedOut");
  check("sourdough: calculates baker's formula weights, DDT water temp & schedule",
    fTxt.toUpperCase().includes("TOTAL DOUGH") && ddt.includes("°F") && sched.includes("Bake"),
    `ddt=${ddt.slice(0, 50)}`);
  await maybeShot(page, "sourdough-desktop.png");
  await checkCleanPage(page, errs, "sourdough");
  await checkMobileOverflow(page, "sourdough");
  await ctx.close();
}

/* ============================================================
   11. diagram.html — Unicode Box Canvas & .SVG Export
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("diagram.html"));
  await page.waitForTimeout(120);
  const preTxt = await page.textContent("#outPre");
  const dlPromise = page.waitForEvent("download");
  await page.click("#svgBtn");
  const dl = await dlPromise;
  const svgStr = readFileSync(await dl.path(), "utf-8");
  check("diagram: renders Unicode box template & exports standalone .SVG",
    preTxt.includes("┌") && svgStr.startsWith("<svg") && svgStr.includes("┌"),
    `preLen=${preTxt.length} svgLen=${svgStr.length}`);
  await maybeShot(page, "diagram-desktop.png");
  await checkCleanPage(page, errs, "diagram");
  await checkMobileOverflow(page, "diagram");
  await ctx.close();
}

/* ============================================================
   12. kanban.html — Add Card, Move Column, Persist Across Reload
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("kanban.html"));
  await page.fill("#tTitle", "Verify Wave 3 Kanban");
  await page.fill("#tTag", "release");
  await page.click("#addForm button[type=submit]");
  await page.waitForTimeout(100);
  await page.reload();
  await page.waitForTimeout(120);
  const bTxt = await page.textContent("#boardMount");
  check("kanban: creates card & persists across reload", bTxt.includes("Verify Wave 3 Kanban") && bTxt.includes("#release"), bTxt.slice(0, 120));
  await maybeShot(page, "kanban-desktop.png");
  await checkCleanPage(page, errs, "kanban");
  await checkMobileOverflow(page, "kanban");
  await ctx.close();
}

/* ============================================================
   13. timelog.html — Manual Log, Rounding Math & Persistence
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("timelog.html"));
  await page.fill("#pName", "Ocean Lab");
  await page.fill("#pTask", "Telemetry QA");
  await page.fill("#pRate", "100");
  await page.fill("#manMin", "90");
  await page.click("#addManBtn");
  await page.waitForTimeout(100);
  const logTxt = await page.textContent("#logBody");
  const kpi = await page.textContent("#kpiGrid");
  check("timelog: logs 90 min at $100/hr ($150.00) and updates KPIs",
    logTxt.includes("Ocean Lab") && kpi.includes("150.00"), `kpi=${kpi.slice(0, 100)}`);
  await checkCleanPage(page, errs, "timelog");
  await checkMobileOverflow(page, "timelog");
  await ctx.close();
}

/* ============================================================
   14. cron.html — 5-Field POSIX Explainer, Next 20 Runs & Epoch
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("cron.html"));
  await page.waitForTimeout(120);
  const desc = await page.textContent("#cronDesc");
  const rows = await page.locator("#runsBody tr").count();
  const ep = await page.textContent("#epochOut");
  check("cron: explains 5-field cron, generates 20 next runs & converts Unix epoch",
    desc.length > 10 && rows === 20 && ep.includes("Z"), `rows=${rows} desc="${desc}"`);
  await checkCleanPage(page, errs, "cron");
  await checkMobileOverflow(page, "cron");
  await ctx.close();
}

/* ============================================================
   15. svgstudio.html — Sanitize, Minify, CSS Data-URI & PNG Export
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("svgstudio.html"));
  await page.waitForTimeout(120);
  const minVal = await page.inputValue("#minOut");
  const uriVal = await page.inputValue("#uriOut");
  const dlPromise = page.waitForEvent("download");
  await page.click("#dlPngBtn");
  const dl = await dlPromise;
  const pngBuf = readFileSync(await dl.path());
  const isPng = pngBuf[0] === 0x89 && pngBuf[1] === 0x50 && pngBuf[2] === 0x4E && pngBuf[3] === 0x47;
  check("svgstudio: minifies SVG, builds CSS data-URI & exports valid PNG via canvas",
    minVal.startsWith("<svg") && uriVal.startsWith('url("data:image/svg+xml,') && isPng,
    `isPng=${isPng} bytes=${pngBuf.length}`);
  await maybeShot(page, "svgstudio-desktop.png");
  await checkCleanPage(page, errs, "svgstudio");
  await checkMobileOverflow(page, "svgstudio");
  await ctx.close();
}

/* ============================================================
   16. audiotrim.html — Demo Clip, Peak/RMS & 16-bit PCM .WAV
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("audiotrim.html"));
  await page.click("#demoBtn");
  await page.waitForTimeout(150);
  const meta = await page.textContent("#metaRow");
  const dlPromise = page.waitForEvent("download");
  await page.click("#exportBtn");
  const dl = await dlPromise;
  const buf = readFileSync(await dl.path());
  const riff = buf.subarray(0, 4).toString("ascii");
  const wave = buf.subarray(8, 12).toString("ascii");
  check("audiotrim: loads demo clip, displays dBFS/RMS & exports valid 16-bit PCM .WAV",
    meta.includes("dBFS") && riff === "RIFF" && wave === "WAVE" && buf.length > 50000,
    `meta=${meta.slice(0, 80)} hdr=${riff}/${wave} bytes=${buf.length}`);
  await maybeShot(page, "audiotrim-desktop.png");
  await checkCleanPage(page, errs, "audiotrim");
  await checkMobileOverflow(page, "audiotrim");
  await ctx.close();
}

/* ============================================================
   17. jwt.html — Ephemeral HS256 Verify, ASN.1 DER X.509 PEM, URL
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("jwt.html"));
  await page.click("#sampleJwtBtn");
  await page.waitForTimeout(120);
  await page.click("#verifyJwtBtn");
  await page.waitForTimeout(120);
  const verdict = await page.textContent("#jwtVerdict");
  const jwtKeys = await page.evaluate(() => Object.keys(localStorage).filter(k => k.includes("jwt")));
  check("jwt: verifies sample HS256 locally with zero secret/token persistence",
    verdict.includes("VERIFIED") && jwtKeys.length === 0, `verdict="${verdict}" keys=${jwtKeys.length}`);

  await maybeShot(page, "jwt-desktop.png");
  await page.click("#tabPem");
  await page.click("#samplePemBtn");
  await page.waitForTimeout(150);
  const pemTxt = await page.textContent("#pemBody");
  check("jwt: pure-JS ASN.1 DER decodes sample X.509 PEM Subject & SHA-256",
    pemTxt.includes("local-sea.example") && pemTxt.includes("SHA-256"), pemTxt.slice(0, 120));

  await page.click("#tabUrl");
  const urlTxt = await page.textContent("#urlBody");
  check("jwt: URL parser breaks down host, port & query parameters",
    urlTxt.includes("api.localsea.dev") && urlTxt.includes("local sea"), urlTxt.slice(0, 100));

  await checkCleanPage(page, errs, "jwt");
  await checkMobileOverflow(page, "jwt");
  await ctx.close();
}

/* ============================================================
   18. subnet.html — IPv4 CIDR/VLSM Split, IPv6 Compress, Ports
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("subnet.html"));
  await page.selectOption("#splitSel", "2");
  await page.waitForTimeout(100);
  const v4 = await page.textContent("#v4Grid");
  const splits = await page.locator("#splitBody tr").count();
  const v6 = await page.textContent("#v6Out");
  await page.fill("#portSearch", "443");
  const pTxt = await page.textContent("#portBody");
  check("subnet: IPv4 CIDR + 4-way split, IPv6 RFC 5952 compress & port search",
    v4.includes("255.255.255.0") && splits === 4 && v6.includes("2001:db8::1") && pTxt.includes("HTTPS"),
    `splits=${splits} v6=${v6.slice(0, 60)}`);
  await checkCleanPage(page, errs, "subnet");
  await checkMobileOverflow(page, "subnet");
  await ctx.close();
}

/* ============================================================
   19. diffmerge.html — Semantic JSONPath Diff & Draft 2020-12 Schema
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("diffmerge.html"));
  await page.waitForTimeout(120);
  const sum = await page.textContent("#diffSummary");
  const body = await page.textContent("#diffBody");
  const schema = await page.textContent("#schemaPre");
  check("diffmerge: detects JSONPath add/remove/change & generates Draft 2020-12 schema",
    body.includes("$.version") && schema.includes("2020-12") && sum.includes("added"),
    `sum="${sum}"`);
  await checkCleanPage(page, errs, "diffmerge");
  await checkMobileOverflow(page, "diffmerge");
  await ctx.close();
}

/* ============================================================
   20. barcode.html — Code 128B, EAN-13 Check Digit & SVG Export
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("barcode.html"));
  await page.waitForTimeout(120);
  const rects128 = await page.locator("#sheetMount svg rect").count();
  await page.selectOption("#symSel", "ean13");
  await page.fill("#valIn", "590123412345");
  await page.waitForTimeout(80);
  const eanTxt = await page.textContent("#sheetMount");
  check("barcode: renders Code 128B vector bars & auto-calculates EAN-13 check digit (7)",
    rects128 > 25 && eanTxt.replace(/\s+/g, "").includes("5901234123457"), `rects=${rects128} ean="${eanTxt.slice(0, 60)}"`);
  await page.selectOption("#symSel", "code128");
  await page.fill("#valIn", "LOCAL-SEA-130");
  await page.selectOption("#sheetSel", "2,4");
  await maybeShot(page, "barcode-desktop.png");
  await checkCleanPage(page, errs, "barcode");
  await checkMobileOverflow(page, "barcode");
  await ctx.close();
}

/* ============================================================
   21. life.html — Strictly Paused on Load, Step, Calm Mode Safe
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("life.html"));
  await page.waitForTimeout(250);
  const g0 = await page.textContent("#genCnt");
  const play0 = await page.textContent("#playBtn");
  check("life: strictly paused on load (generation stays 0)", g0 === "0" && /run/i.test(play0), `g0=${g0} btn=${play0}`);

  await page.click("#stepBtn");
  const g1 = await page.textContent("#genCnt");
  check("life: single Step advances generation to 1", g1 === "1", `g1=${g1}`);

  await page.click("#playBtn");
  await page.waitForTimeout(150);
  await page.click("#calmBtn");
  await page.waitForTimeout(120);
  const playCalm = await page.textContent("#playBtn");
  check("life: Calm Mode immediately pauses running simulation", /run/i.test(playCalm), `btn=${playCalm}`);
  await page.click("#calmBtn");

  await maybeShot(page, "life-desktop.png");
  await checkCleanPage(page, errs, "life");
  await checkMobileOverflow(page, "life");
  await ctx.close();
}

/* ============================================================
   22. Upgrade 1: weather.html — Multi-Location Cached Glance Strip
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  const requested = [];
  await page.route("https://api.weather.gov/**", route => {
    requested.push(route.request().url());
    return route.fulfill({
      status: 200, contentType: "application/json",
      body: JSON.stringify({
        properties: {
          gridId: "LOX", gridX: 154, gridY: 44, radarStation: "KVTX",
          relativeLocation: { properties: { city: "Los Angeles", state: "CA" } },
          forecast: "https://api.weather.gov/gridpoints/LOX/154,44/forecast",
          forecastHourly: "https://api.weather.gov/gridpoints/LOX/154,44/forecast/hourly",
          observationStations: "https://api.weather.gov/gridpoints/LOX/154,44/stations",
          periods: [{ name: "Today", startTime: new Date().toISOString(), isDaytime: true, temperature: 72, temperatureUnit: "F", shortForecast: "Sunny", windDirection: "W", windSpeed: "8 mph" }]
        },
        features: []
      })
    });
  });
  await page.addInitScript(() => {
    localStorage.setItem("suite.locations", JSON.stringify({
      schema: 1, activeId: "la",
      items: [
        { id: "la", label: "Los Angeles, CA", lat: 34.052, lon: -118.244, revision: 1 },
        { id: "nyc", label: "New York, NY", lat: 40.713, lon: -74.006, revision: 1 }
      ]
    }));
    localStorage.setItem("suite.location", JSON.stringify({ lat: 34.052, lon: -118.244, label: "Los Angeles, CA" }));
    localStorage.setItem("suite.cache.weather.hourly_40.713_-74.006", JSON.stringify({
      t: Date.now(),
      v: { properties: { periods: [{ temperature: 48, temperatureUnit: "F", shortForecast: "Partly Cloudy" }] } }
    }));
  });
  await page.goto(urlOf("weather.html"));
  await page.waitForTimeout(350);
  const glanceVisible = await page.locator("#locGlance").isVisible();
  const glanceTxt = await page.textContent("#locGlance");
  const fetchedNyc = requested.some(u => u.includes("40.713"));
  check("weather upgrade: 2+ saved locations shows cached glance strip with zero extra fetches for inactive place",
    glanceVisible && glanceTxt.includes("New York, NY") && glanceTxt.includes("48°F") && !fetchedNyc,
    `visible=${glanceVisible} fetchedNyc=${fetchedNyc} txt="${glanceTxt}"`);
  await checkCleanPage(page, errs, "weather upgrade");
  await ctx.close();
}

/* ============================================================
   23. Upgrade 2: recipes.html — Weekly Meal Plan → Checklists Push
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("recipes.html"));
  await page.waitForTimeout(150);
  const firstOpt = await page.locator("#mpMon option").nth(1).getAttribute("value");
  await page.selectOption("#mpMon", firstOpt);
  await page.selectOption("#mpThu", firstOpt);
  await page.click("#pushGroceryBtn");
  await page.waitForTimeout(120);
  const clData = await page.evaluate(() => JSON.parse(localStorage.getItem("suite.checklists.v1") || "null"));
  check("recipes upgrade: meal grid pushes aggregated grocery list into suite.checklists.v1",
    clData && Array.isArray(clData.lists) && clData.lists.length === 1 &&
    clData.lists[0].name.startsWith("Weekly Groceries") &&
    clData.lists[0].items.some(it => it.text.includes("flour") && it.text.includes("(×2)")),
    JSON.stringify(clData && clData.lists && clData.lists[0] && clData.lists[0].name));

  /* Verify checklists.html actually renders the pushed list cleanly */
  await page.goto(urlOf("checklists.html"));
  await page.waitForTimeout(150);
  const clPageTxt = await page.textContent("#items");
  check("recipes → checklists bridge: checklists.html opens pushed Weekly Groceries cleanly",
    clPageTxt.includes("all-purpose flour (×2)"), clPageTxt.slice(0, 120));
  await checkCleanPage(page, errs, "recipes upgrade");
  await ctx.close();
}

/* ============================================================
   24. Upgrade 3: notes.html — Search, #Tag Pills, Pin & [[Wiki-Links]]
   ============================================================ */
{
  const { ctx, page, errs } = await freshPage();
  await page.goto(urlOf("notes.html"));
  await page.waitForTimeout(120);
  await page.fill("#editor", "# Field Journal\n\nSaw a monarch today #nature — see [[Milkweed Notes]] for details.");
  await page.waitForTimeout(750);

  const tagPills = await page.locator("#tagStrip .tag-pill").allTextContents();
  const hasWiki = await page.locator("#preview a.wiki-link").count();
  check("notes upgrade: extracts #nature tag pill & renders clickable [[Milkweed Notes]] wiki-link",
    tagPills.includes("#nature") && hasWiki === 1, `tags=${JSON.stringify(tagPills)} wiki=${hasWiki}`);

  await page.click("#preview a.wiki-link");
  await page.waitForTimeout(150);
  const newTitle = await page.inputValue("#noteTitle");
  check("notes upgrade: clicking [[Milkweed Notes]] creates and opens linked note",
    newTitle === "Milkweed Notes", `title="${newTitle}"`);

  /* Pin Welcome note and verify it sorts to top */
  await page.locator("#noteList li").nth(1).locator(".pin-btn").click();
  await page.waitForTimeout(100);
  const firstNm = await page.locator("#noteList li .nm").first().textContent();
  check("notes upgrade: pinning a note sorts it to top of sidebar",
    firstNm === "Welcome", `first="${firstNm}"`);

  /* Search filter narrows list */
  await page.fill("#noteSearch", "monarch");
  await page.waitForTimeout(80);
  const filteredCount = await page.locator("#noteList li").count();
  check("notes upgrade: live sidebar search filters notes", filteredCount === 1, `count=${filteredCount}`);

  await checkCleanPage(page, errs, "notes upgrade");
  await ctx.close();
}

await browser.close();
console.log(`\nv1.3-wave3: ${passed} passed, ${failures.length} failed`);
if (failures.length) {
  console.error("FAILURES:\n - " + failures.join("\n - "));
  process.exit(1);
}
