/* Local Sea Visual, Theme, Calm Mode, Overflow & WCAG AA Contrast Gate.
   Run: node tests/local-sea-visual.mjs */
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import { mkdirSync } from "node:fs";
import { resolve, join } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const EV = join(ROOT, "tests", "evidence", "local-sea-v1");
mkdirSync(EV, { recursive: true });

const SAMPLE_PAGES = [
  "index.html",
  "settings.html",
  "weather.html",
  "tides.html",
  "quakes.html",
  "iss.html",
  "parks.html",
  "treasury.html",
  "fedregister.html",
  "emergency.html",
  "periodic.html",
  "notes.html",
  "focus.html",
  "color.html",
  "qr.html",
  "arcade.html",
  "optical.html",
  "chromalink.html"
];

const SCREENSHOT_TARGETS = [
  { file: "index.html", name: "hub-desktop-abyssal.png", vp: { width: 1440, height: 900 }, mode: "dark" },
  { file: "index.html", name: "hub-desktop-sunlit.png", vp: { width: 1440, height: 900 }, mode: "light" },
  { file: "index.html", name: "hub-desktop-calm.png", vp: { width: 1440, height: 900 }, mode: "calm" },
  { file: "index.html", name: "hub-mobile-abyssal.png", vp: { width: 390, height: 844 }, mode: "dark" },
  { file: "settings.html", name: "settings-desktop-abyssal.png", vp: { width: 1440, height: 900 }, mode: "dark" },
  { file: "weather.html", name: "weather-desktop-abyssal.png", vp: { width: 1440, height: 900 }, mode: "dark" },
  { file: "tides.html", name: "tides-desktop-abyssal.png", vp: { width: 1440, height: 900 }, mode: "dark" },
  { file: "periodic.html", name: "periodic-desktop-abyssal.png", vp: { width: 1440, height: 900 }, mode: "dark" },
  { file: "arcade.html", name: "arcade-desktop-abyssal.png", vp: { width: 1440, height: 900 }, mode: "dark" }
];

let browser;
try { browser = await chromium.launch({ channel: "chrome" }); }
catch { browser = await chromium.launch(); }

const failures = [];
const check = (label, ok, detail = "") => {
  console.log(`${ok ? "ok  " : "FAIL"} ${label}${ok || !detail ? "" : ` — ${detail}`}`);
  if (!ok) failures.push(`${label}${detail ? `: ${detail}` : ""}`);
};

const CONTRAST_HELPER = () => {
  const parseRgb = (s) => {
    const m = String(s || "").match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (!m) return null;
    return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] === undefined ? 1 : Number(m[4])];
  };
  const blend = (fg, bg) => {
    const a = fg[3];
    return [
      fg[0] * a + bg[0] * (1 - a),
      fg[1] * a + bg[1] * (1 - a),
      fg[2] * a + bg[2] * (1 - a),
      1
    ];
  };
  const lum = ([r, g, b]) => {
    const f = (v) => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (c1, c2) => {
    const l1 = lum(c1), l2 = lum(c2);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  };
  const htmlBg = parseRgb(getComputedStyle(document.documentElement).backgroundColor) || [2, 24, 32, 1];
  const cardEl = document.querySelector(".panel, .card, .os-window") || document.body;
  const rawCardBg = parseRgb(getComputedStyle(cardEl).backgroundColor) || htmlBg;
  const effCardBg = blend(rawCardBg, htmlBg);
  const bodyFg = parseRgb(getComputedStyle(document.body).color) || [235, 255, 255, 1];
  const mutedEl = document.querySelector("footer, .tag, .muted, .cat-desc, .hint");
  const mutedFg = mutedEl ? parseRgb(getComputedStyle(mutedEl).color) : null;
  return {
    htmlBg: getComputedStyle(document.documentElement).backgroundColor,
    bodyContrast: Number(ratio(bodyFg, effCardBg).toFixed(2)),
    mutedContrast: mutedFg ? Number(ratio(mutedFg, effCardBg).toFixed(2)) : null
  };
};

for (const file of SAMPLE_PAGES) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.route(/^https?:/, r => r.abort());
  const page = await ctx.newPage();
  await page.goto(pathToFileURL(join(ROOT, "dist", file)).href);
  await page.waitForTimeout(300);
  await page.keyboard.press("Escape");

  const init = await page.evaluate(() => ({
    theme: document.documentElement.dataset.theme,
    hasCaustic: !!document.querySelector(".caustic-bg"),
    hasGrid: !!document.querySelector(".wireframe-floor"),
    hasScan: !!document.querySelector(".scanlines"),
    hasSprites: !!document.getElementById("suiteSeaSprites"),
    hasCalmBtn: !!document.querySelector("#calmBtn, .calm-btn"),
    overflowDesktop: document.documentElement.scrollWidth - document.documentElement.clientWidth
  }));
  check(`${file}: boots Abyssal Seapunk default + FX + sprites + Calm button`,
    init.theme === "dark" && init.hasCaustic && init.hasGrid && init.hasScan && init.hasSprites && init.hasCalmBtn,
    JSON.stringify(init));
  check(`${file}: desktop (1440px) zero horizontal overflow`, init.overflowDesktop <= 1, `delta=${init.overflowDesktop}px`);

  const darkContrast = await page.evaluate(CONTRAST_HELPER);
  check(`${file}: Abyssal dark contrast >= 4.5:1`,
    darkContrast.bodyContrast >= 4.5 && (darkContrast.mutedContrast === null || darkContrast.mutedContrast >= 4.5),
    JSON.stringify(darkContrast));

  /* Toggle Sunlit Reef 99 Light */
  await page.locator("#themeBtn, .theme-btn").first().click();
  await page.waitForTimeout(120);
  const lightTheme = await page.evaluate(() => document.documentElement.dataset.theme);
  const lightContrast = await page.evaluate(CONTRAST_HELPER);
  check(`${file}: Sunlit Reef light contrast >= 4.5:1`,
    lightTheme === "light" && lightContrast.bodyContrast >= 4.5 && (lightContrast.mutedContrast === null || lightContrast.mutedContrast >= 4.5),
    JSON.stringify({ lightTheme, ...lightContrast }));
  await page.locator("#themeBtn, .theme-btn").first().click();

  /* Toggle Calm Mode */
  await page.locator("#calmBtn, .calm-btn").first().click();
  await page.waitForTimeout(120);
  const calmState = await page.evaluate(() => ({
    calm: document.documentElement.dataset.calm,
    causticDisp: getComputedStyle(document.querySelector(".caustic-bg")).display,
    gridDisp: getComputedStyle(document.querySelector(".wireframe-floor")).display,
    scanDisp: getComputedStyle(document.querySelector(".scanlines")).display
  }));
  const calmContrast = await page.evaluate(CONTRAST_HELPER);
  check(`${file}: Calm Mode hides FX & keeps AA contrast`,
    calmState.calm === "on" && calmState.causticDisp === "none" && calmState.gridDisp === "none" && calmState.scanDisp === "none" && calmContrast.bodyContrast >= 4.5,
    JSON.stringify({ ...calmState, ...calmContrast }));
  await page.locator("#calmBtn, .calm-btn").first().click();

  /* Mobile 390x844 overflow check */
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(150);
  const mobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check(`${file}: mobile (390px) zero horizontal overflow`, mobileOverflow <= 1, `delta=${mobileOverflow}px`);

  await ctx.close();
}

/* Capture visual evidence screenshots */
for (const shot of SCREENSHOT_TARGETS) {
  const ctx = await browser.newContext({ viewport: shot.vp });
  await ctx.route(/^https?:/, r => r.abort());
  const page = await ctx.newPage();
  await page.goto(pathToFileURL(join(ROOT, "dist", shot.file)).href);
  await page.waitForTimeout(350);
  await page.keyboard.press("Escape");
  if (shot.mode === "light") {
    await page.locator("#themeBtn, .theme-btn").first().click();
    await page.waitForTimeout(150);
  } else if (shot.mode === "calm") {
    await page.locator("#calmBtn, .calm-btn").first().click();
    await page.waitForTimeout(150);
  }
  await page.screenshot({ path: join(EV, shot.name), fullPage: false });
  console.log(`shot tests/evidence/local-sea-v1/${shot.name}`);
  await ctx.close();
}

await browser.close();
console.log(failures.length ? `\nlocal-sea-visual: ${failures.length} FAILURE(S)` : "\nlocal-sea-visual: ALL CHECKS PASSED");
process.exit(failures.length ? 1 : 0);
