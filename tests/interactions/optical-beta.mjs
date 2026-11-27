/* tests/interactions/optical-beta.mjs — Optical Transfer Beta (v5 batch beta) */
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import { mkdirSync } from "node:fs";
import { resolve, join } from "node:path";

export const selectors = [
  "body", ".wrap", ".app-bar", "#themeBtn", ".tabs", "#sendTab", "#receiveTab",
  "#loadSampleBtn", "#senderPrepSummary", "#prepareBtn", "footer",
];

export const screenshotAfterInteract = true;

export async function interact({ page, log }) {
  await page.click("#loadSampleBtn");
  await page.click("#prepareBtn");
  await page.waitForTimeout(250);
  const status = await page.textContent("#sendStatus");
  const blocks = await page.textContent("#prepBlocks");
  log(`Optical Beta prepared: status=${status}, blocks=${blocks}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const ROOT = resolve(import.meta.dirname, "../..");
  const EV = join(ROOT, "tests", "evidence", "v5-batch-beta");
  mkdirSync(EV, { recursive: true });
  const url = pathToFileURL(join(ROOT, "dist", "optical-beta.html")).href;
  let browser;
  try { browser = await chromium.launch({ channel: "chrome" }); }
  catch { browser = await chromium.launch(); }

  for (const [label, viewport, theme] of [
    ["desktop-light", { width: 1440, height: 900 }, "light"],
    ["phone-dark", { width: 390, height: 844 }, "dark"],
  ]) {
    const ctx = await browser.newContext({ viewport });
    let netCount = 0;
    await ctx.route(/^https?:/, r => { netCount++; r.abort(); });
    const page = await ctx.newPage();
    const errs = [];
    page.on("console", m => { if (m.type() === "error") errs.push(`console: ${m.text()}`); });
    page.on("pageerror", e => errs.push(`pageerror: ${String(e)}`));
    await page.addInitScript(t => {
      localStorage.setItem("suite.theme", t);
      window.__csp = [];
      document.addEventListener("securitypolicyviolation", e => window.__csp.push(e.violatedDirective));
    }, theme);
    await page.goto(url);
    await page.waitForTimeout(250);
    await page.click("#loadSampleBtn");
    await page.click("#prepareBtn");
    await page.waitForTimeout(250);
    await page.click("#streamBtn");
    await page.waitForTimeout(200);
    await page.click("#pauseBtn");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    const csp = await page.evaluate(() => window.__csp);
    if (errs.length || csp.length || netCount || overflow) {
      console.error(`FAIL optical-beta ${label}:`, { errs, csp, netCount, overflow });
      process.exitCode = 1;
    } else {
      console.log(`ok   optical-beta ${label}`);
    }
    await page.screenshot({ path: join(EV, `optical-beta-${label}.png`), fullPage: true });
    await ctx.close();
  }
  await browser.close();
}
