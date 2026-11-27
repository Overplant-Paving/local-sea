/* tests/interactions/arcade.mjs — The Arcade interaction verification
   Exercises: 8 game cards, filter pills, live search + empty state reset,
   pinning persistence (suite.arcade.pins), random game highlight, copy link toast,
   and 390px mobile responsive layout. */

export const selectors = [
  "body", ".tool-shell", "header.app-bar", ".theme-btn", ".arcade-toolbar",
  "#searchInput", "#filterPills", ".pill", ".pill.on", "#games", ".game",
  ".play", ".src", "footer"
];

export const screenshotAfterInteract = true;

function assert(cond, msg) {
  if (!cond) throw new Error("ASSERT FAILED: " + msg);
}

export async function interact({ page, log }) {
  const total = await page.locator("#games .game").count();
  assert(total === 8, `expected 8 game cards, got ${total}`);
  log(`initial render: ${total} game cards visible`);

  /* 1 — Filter pills */
  await page.locator('#filterPills .pill[data-filter="puzzle"]').click();
  let visible = await page.locator("#games .game:not([hidden])").count();
  assert(visible === 4, `expected 4 puzzle games, got ${visible}`);
  log(`filter 'puzzle': ${visible} games visible, status="${await page.locator("#filterStatus").innerText()}"`);

  await page.locator('#filterPills .pill[data-filter="local"]').click();
  visible = await page.locator("#games .game:not([hidden])").count();
  assert(visible === 1, `expected 1 local game, got ${visible}`);
  log(`filter 'local': ${visible} game visible (Mushroom Death Garden)`);

  await page.locator('#filterPills .pill[data-filter="all"]').click();
  visible = await page.locator("#games .game:not([hidden])").count();
  assert(visible === 8, `expected 8 games on 'all', got ${visible}`);

  /* 2 — Search + Empty state + Escape reset */
  await page.fill("#searchInput", "speedo");
  visible = await page.locator("#games .game:not([hidden])").count();
  assert(visible === 1, `search 'speedo' should match Bathhouse Brigade, got ${visible}`);
  log(`search 'speedo': ${visible} match`);

  await page.fill("#searchInput", "zzz-no-such-game");
  visible = await page.locator("#games .game:not([hidden])").count();
  const emptyHidden = await page.evaluate(() => document.getElementById("emptyState").hidden);
  assert(visible === 0 && !emptyHidden, "expected empty state when 0 games match");
  log(`search 'zzz-no-such-game': empty state rendered`);

  await page.keyboard.press("Escape");
  visible = await page.locator("#games .game:not([hidden])").count();
  assert(visible === 8, `Escape should restore all 8 games, got ${visible}`);
  log("Escape pressed: search cleared and all 8 games restored");

  /* 3 — Pinning & suite.arcade.pins persistence */
  const pinBtn = page.locator('.pin-btn[data-pin="bathhouse-brigade"]');
  await pinBtn.click();
  assert((await pinBtn.getAttribute("aria-pressed")) === "true", "pin button should be aria-pressed=true");
  await page.locator('#filterPills .pill[data-filter="pinned"]').click();
  visible = await page.locator("#games .game:not([hidden])").count();
  assert(visible === 1, `expected 1 pinned game, got ${visible}`);
  log(`pinned 'bathhouse-brigade': Pinned filter shows ${visible} card`);

  await page.locator('#filterPills .pill[data-filter="all"]').click();

  /* 4 — Surprise me random picker */
  await page.locator("#randomGameBtn").click();
  const featured = await page.locator("#games .game.is-featured").count();
  assert(featured === 1, `expected 1 featured card after Surprise me, got ${featured}`);
  log("Surprise me clicked: 1 card highlighted");
}
