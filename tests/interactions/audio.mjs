/* tests/interactions/audio.mjs — Audio Transfer (v5 batch beta) */
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import { mkdirSync } from "node:fs";
import { resolve, join } from "node:path";

export const selectors = [
  "body", ".wrap", ".app-bar", "#themeBtn", ".tabs", "#sendTab", "#receiveTab",
  "#sendPanel", "#receivePanel", "#loadSampleBtn", "#sendScheduleValue", "footer",
];

export const screenshotAfterInteract = true;

export async function interact({ page, log }) {
  await page.click("#loadSampleBtn");
  await page.waitForTimeout(250);
  const name = await page.textContent("#sendName");
  const schedule = await page.textContent("#sendScheduleValue");
  const sha = await page.textContent("#sendSha");
  log(`Sample loaded: name=${name}, schedule=${schedule}, sha=${sha.slice(0, 16)}…`);
  await page.click("#receiveTab");
  const rxVisible = await page.isVisible("#receivePanel");
  log(`Receive tab active: receivePanel visible=${rxVisible}`);
  await page.click("#sendTab");
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const ROOT = resolve(import.meta.dirname, "../..");
  const EV = join(ROOT, "tests", "evidence", "v5-batch-beta");
  mkdirSync(EV, { recursive: true });
  const url = pathToFileURL(join(ROOT, "dist", "audio.html")).href;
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
    await page.waitForTimeout(300);
    await page.click("#loadSampleBtn");
    await page.waitForTimeout(250);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    const csp = await page.evaluate(() => window.__csp);
    if (errs.length || csp.length || netCount || overflow) {
      console.error(`FAIL audio ${label}:`, { errs, csp, netCount, overflow });
      process.exitCode = 1;
    } else {
      console.log(`ok   audio ${label}`);
    }
    await page.screenshot({ path: join(EV, `audio-${label}.png`), fullPage: true });
    await ctx.close();
  }
  await browser.close();
}
