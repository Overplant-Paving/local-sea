/* tests/interactions/chromalink.mjs — ChromaLink (v5 batch beta) */
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import { mkdirSync } from "node:fs";
import { resolve, join } from "node:path";

export const selectors = [
  "body", ".wrap", ".app-bar", "#themeBtn", "#clToolbar", "#clModeBadge",
  "#chromalink-app", "footer",
];

export const screenshotAfterInteract = true;

export async function interact({ page, log }) {
  await page.click(".cl-mode-btn:has-text('Send')");
  await page.waitForSelector(".cl-sender", { timeout: 10000 });
  await page.click("#clLoadSampleBtn");
  await page.waitForTimeout(200);
  const badge = await page.textContent("#clModeBadge");
  const hint = await page.textContent("#clCarrierHint");
  log(`ChromaLink Send: badge=${badge}, carrier=${hint}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const ROOT = resolve(import.meta.dirname, "../..");
  const EV = join(ROOT, "tests", "evidence", "v5-batch-beta");
  mkdirSync(EV, { recursive: true });
  const url = pathToFileURL(join(ROOT, "dist", "chromalink.html")).href;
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
    await page.goto(`${url}?mode=send`);
    await page.waitForSelector(".cl-sender", { timeout: 10000 });
    await page.click("#clLoadSampleBtn");
    await page.waitForTimeout(200);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    const csp = await page.evaluate(() => window.__csp);
    if (errs.length || csp.length || netCount || overflow) {
      console.error(`FAIL chromalink ${label}:`, { errs, csp, netCount, overflow });
      process.exitCode = 1;
    } else {
      console.log(`ok   chromalink ${label}`);
    }
    await page.screenshot({ path: join(EV, `chromalink-${label}.png`), fullPage: true });
    await ctx.close();
  }
  await browser.close();
}
