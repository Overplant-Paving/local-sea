/* tests/interactions/focus.mjs — Focus Timer (Pomodoro, WebAudio chime, session log). */

const FIXED = new Date("2026-07-15T09:00:00");

export const selectors = [
  "body", "header h1", ".theme-btn", ".back", ".timer",
  "#modeRow button.on", ".clock", "#startBtn", "#settings", ".scard", "footer"
];

export const screenshotAfterInteract = true;

export async function interact({ page, log }) {
  await page.clock.install({ time: FIXED });

  log(`initial clock="${await page.locator("#clock").innerText()}" phase="${await page.locator("#phase").innerText()}" rounds=${await page.locator("#rounds .rdot").count()}`);

  // Mode buttons & aria-pressed
  await page.click('#modeRow button[data-mode="short"]');
  log(`short mode clock="${await page.locator("#clock").innerText()}" aria-pressed=${await page.getAttribute('#modeRow button[data-mode="short"]', "aria-pressed")}`);
  await page.click('#modeRow button[data-mode="long"]');
  log(`long mode clock="${await page.locator("#clock").innerText()}"`);
  await page.click('#modeRow button[data-mode="focus"]');

  // Configure 1-minute focus session and run to completion
  await page.locator("#settings summary").click();
  await page.fill("#sFocus", "1");
  await page.dispatchEvent("#sFocus", "change");
  await page.fill("#sAuto", "0");
  await page.dispatchEvent("#sAuto", "change");
  log(`after 1m setting: clock="${await page.locator("#clock").innerText()}"`);

  await page.click("#startBtn");
  await page.clock.fastForward(30000);
  log(`mid-run (30s): clock="${await page.locator("#clock").innerText()}" btn="${await page.locator("#startBtn").innerText()}"`);
  await page.clock.fastForward(31000);
  log(`completed focus block -> mode="${await page.locator("#phase").innerText()}" doneDots=${await page.locator("#rounds .rdot.done").count()}`);

  const stats = await page.locator("#summary .scard b").allInnerTexts();
  log(`summary cards [todayBlocks, todayMin, streak, allTime]: ${JSON.stringify(stats)}`);

  // Export button updates #dataHint
  await page.click("#exportBtn");
  log(`export hint: "${await page.locator("#dataHint").innerText()}"`);

  // Restore 25m focus for clean final state
  await page.fill("#sFocus", "25");
  await page.dispatchEvent("#sFocus", "change");
  await page.click('#modeRow button[data-mode="focus"]');
  log(`restored focus clock="${await page.locator("#clock").innerText()}"`);
}

export async function v1Interact({ page }) {
  await page.clock.install({ time: FIXED });
  await page.locator("#settings summary").click();
  await page.fill("#sFocus", "25");
  await page.dispatchEvent("#sFocus", "change");
}
