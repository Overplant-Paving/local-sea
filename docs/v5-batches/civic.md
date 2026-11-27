# V5 Batch Migration Report — Civic & Public Records (`civic`)

Branch: `v5-batch-civic`
Scope: `voting`, `fedregister`, `recalls`, `treasury`, `congress`, `spending`

---

## 1. Per-Tool Summary of Improvements

### 1.1 `voting` — Election & Voting Info (`tools/voting.html`)
- **v5 Shell & Chrome:** Migrated to `.tool-shell.tool-shell--wide.wrap` and standard `<header class="app-bar topbar">` with `.app-bar-top`, `.app-bar-title`, `.app-bar-actions`, and `.app-bar-meta` status badge (`Offline · 51 jurisdictions`). Updated `<title>` to `Election & Voting Info · Local Suite 5`.
- **Multi-Cycle Federal Election Countdown (`#countdown`):** Generalized `nextElection()` into `upcomingElections(count)` so the hero countdown card displays both the next federal general election countdown and a secondary pill showing the following federal cycle (e.g., 2028 Presidential after 2026 Midterms), plus a `Copy date` button (`#copyElectionBtn`) with `Suite.ui.toast`.
- **Enhanced Pinned Jurisdiction Card (`#pinned`):** Added a state postal badge, `Copy links` (`#copyStateBtn`) to copy the official state election office and `vote.gov` registration URLs to the clipboard, and a direct `Unpin` button (`#unpinStateBtn`).
- **Directory Filter & Table UX (`#stateTable`):**
  - Added live match counter (`#matchCount`, `aria-live="polite"`), `Clear` button (`#clearSearchBtn`), and `Escape` key handler on `#search`.
  - Added an explicit empty-state table row with a `Show all 51 jurisdictions` reset button (`#resetFilterBtn`) when a filter matches zero rows.
  - Made table `.pinbtn` buttons toggleable (clicking a pinned row's button unpins it) with `aria-pressed="true"|"false"` and descriptive `aria-label`.
  - Wrapped `#stateTable` in `.table-scroll` (`position: relative; overflow-x: auto`) with mobile-friendly cell wrapping so 390px viewports have zero document overflow.

### 1.2 `fedregister` — Federal Register Daily (`tools/fedregister.html`)
- **v5 Shell & Chrome:** Migrated to `.tool-shell.tool-shell--wide.wrap` and `<header class="app-bar topbar">` with a live status indicator (`#statusDot`) reflecting fetch/cache/offline state. Updated `<title>` to `Federal Register Daily · Local Suite 5`.
- **Business-Day Date Stepping:** Added `← Prev` (`#prevDayBtn`), `Next →` (`#nextDayBtn`), and `Today` (`#todayBtn`) buttons next to `#dateInput`. Stepping skips Saturday/Sunday automatically since the Federal Register publishes on federal business days.
- **Empty-Issue Quick Recovery:** When a weekend, holiday, or pre-publication morning issue returns zero documents, the empty-state `.card-msg` now includes a `Load previous weekday` button that jumps directly to the preceding weekday issue.
- **Client-Side Keyword Filter & Reset:** Added `#docSearch` (`type="search"`) to filter the loaded day's documents across title, abstract, document number, and agency names (`Escape` clears), plus `#clearFiltersBtn` (`Reset filters`) and `#filterMeta` (`aria-live="polite"`) showing active filter counts.
- **Document Citations & Export:** Added `Copy list` (`#copyListBtn`) to copy the visible document list and per-card `Doc. <document_number>` badges with a `copy` button to copy the citation and URL. Added Left/Right/Home/End arrow-key navigation across `#typePills`.

### 1.3 `recalls` — Recall Radar (`tools/recalls.html`)
- **v5 Shell & Chrome:** Migrated to `.tool-shell.tool-shell--wide.wrap` and `<header class="app-bar topbar">`. Redesigned the 3-source layout (`.grid3`) into high-craft v5 panels with tabular count badges (`#foodN`, `#vehN`, `#prodN`). Updated `<title>` to `Recall Radar · Local Suite 5`.
- **Populated `#locNote` Provenance:** Wired the previously unused `#locNote` element so when the initial state is inferred from `suite.location`, it displays `(from your saved location — pick any state to save)` and clears once manually chosen.
- **Page-Wide Keyword Filter & Summary Copy:** Added `#recallFilter` (`type="search"`, `Escape` clears) to filter visible recall cards across all three panels (FDA food, NHTSA vehicles, CPSC products) in real time, and `Copy summary` (`#copyRecallsBtn`) to copy an overview of loaded recalls.
- **Vehicle Form Validation & Duplicate Guard:** Added inline validation feedback (`#carFormHint`, `aria-live="polite"`) when `#addCar` is clicked with missing fields or out-of-range years (preserving the no-op contract on empty submit), plus a duplicate-vehicle check with toast feedback.

### 1.4 `treasury` — Treasury & Debt Dashboard (`tools/treasury.html`)
- **v5 Shell & Chrome:** Migrated to `.tool-shell.tool-shell--wide.wrap` and `<header class="app-bar topbar">` with live `#statusDot`, `Copy snapshot` (`#copySnapshotBtn`), and `↻ Refresh` (`#refreshBtn`). Updated `<title>` to `Treasury & National Debt · Local Suite 5`.
- **v5 Fiscal Instrument Styling:** Upgraded `#hero` with monospace tabular debt readout, inset 1-year SVG trend container, and card-grid per-citizen/per-household metrics (`#hero .pc`).
- **Section Copy Actions & Auction Filtering:** Added `Copy rates` (`#copyRatesBtn`) and `Copy auctions` (`#copyAuctionsBtn`) for TSV export of the Treasury tables, plus security-type filter pills (`#aucTypePills`: All, Bills, Notes, Bonds, TIPS, FRNs) and a term/date keyword filter (`#auctionFilter`, `Escape` clears) above `#auctionsBox`.

### 1.5 `congress` — Congress Tracker (`tools/congress.html`)
- **v5 Shell & Chrome:** Migrated to `.tool-shell.tool-shell--wide.wrap` and `<header class="app-bar topbar">` with live `#statusDot`. Updated `<title>` to `Congress Tracker · Local Suite 5`.
- **Bill Search & Chamber Filter (`#billFilterWrap`):** Added client-side keyword search (`#billSearch`, `Escape` clears) across bill number, title, and latest action text, a chamber selector (`#chamberSel`: All chambers, House, Senate), and a live count pill (`#billCount`) on the `Recent bills` and `Passed this week` tabs (automatically hidden on `My delegation` to preserve direct keyboard tab order from `.tab[data-view="delegation"]` to `#stateSel` and `#list .member`).
- **Keyboard & Copy Enhancements:** Added Left/Right arrow-key navigation across `.tab` buttons, a `copy list` action (`#copyViewBtn`) in `#toolrow` that copies either visible bills or delegation members, expand/collapse state hints (`Sponsored bills ▾` / `Hide bills ▴`) on `.member` cards, and a link to `settings.html#keysCard` alongside the `api.data.gov/signup/` link on the key card.

### 1.6 `spending` — Federal Spending Explorer (`tools/spending.html`)
- **v5 Shell & Chrome:** Migrated to `.tool-shell.tool-shell--wide.wrap` and `<header class="app-bar topbar">` with live `#statusDot`. Updated `<title>` to `Federal Spending Explorer · Local Suite 5`.
- **Agency Search & Full-List Toggle:** Added `#agFilter` (`type="search"`, `Escape` clears) and `Top 15` (`#top15Btn`) / `All agencies` (`#allAgBtn`) toggle pills above `#agBox`. Defaults to `Top 15` on boot (preserving the 15-row initial contract) while allowing users to inspect or search all ~100 reporting federal agencies (such as NASA, GSA, NSF, EPA) along with their true overall rank.
- **Copy Helpers:** Added `Copy table` (`#copyAgenciesBtn`) for the agencies table and `Copy state summary` (`#copyStateBtn`) for the selected state's prime award metrics and USAspending profile link.

---

## 2. Bugs Fixed

1. **`voting.html` — Raw `localStorage.removeItem` bypass & unescaped `.innerHTML` expressions:**
   - Replaced raw `localStorage.removeItem(PIN_KEY)` with `Suite.store.remove(PIN_KEY)`.
   - Wrapped all template expressions inside `.innerHTML` (`renderCountdown`, `renderPinned`, `renderTable`) with `Suite.esc(...)` so no unescaped interpolation relies on allowlist exemptions.
   - Fixed mobile horizontal overflow at `390px` caused by unwrapped table cells and `.sr-only` positioning inside `.table-scroll`.
2. **`recalls.html` — Dead `#locNote` element:**
   - `#locNote` existed in markup and CSS in v4 but was never populated by JS when `curState` was inferred from `suite.location`. Populated `#locNote` when location-derived and cleared it once the user explicitly selects a state.
3. **`treasury.html` — Unescaped `.innerHTML` expressions:**
   - Wrapped new template interpolations with `Suite.esc(...)` and preserved processed v1 cache shapes (`cachePutProcessed`) so warm-cache and stale-offline reloads work seamlessly.

---

## 3. Tests Changed and Why

- `tests/interactions/voting.mjs`: Added assertions verifying the new `#matchCount` live pill, the zero-match empty state row in `#stateTable tbody`, and `Escape`-key filter reset.
- `tests/interactions/fedregister.mjs`: Added assertions verifying the new `#docSearch` client-side keyword filter no-match state and `Escape`-key reset.
- `tests/interactions/recalls.mjs`: Added log/verification that `#locNote` is populated when state is derived from `suite.location`.
- `tests/interactions/treasury.mjs`: Added verification of the new `#aucTypePills` security-type filter (`Bills` -> `All`) on `#auctionsBox`.
- `tests/interactions/congress.mjs`: Added verification of the new `#chamberSel` chamber filter on the `Passed this week` tab.
- `tests/interactions/spending.mjs`: Added assertions verifying the new `#allAgBtn` (`All agencies` -> 18 fixture rows), `#agFilter` (`"NASA"` -> 1 row), and `Escape` + `#top15Btn` restoration to 15 rows.

---

## 4. Verification Results

- **`python3 build.py && python3 build.py --check`:** Passed (`0` fatal gate failures, `0` new warnings; all 13 gates + negative tests green).
- **Per-tool verification (`tests/verify-tool.mjs`):**
  - `voting`: PASS (v1 vs v2 parity, selectors, theme toggle, localStorage key parity, 0 console/page errors, 0 failed requests).
  - `fedregister`: PASS (live fetch, type pills, agency chips, keyword filter, stale-cache offline fallback, uncached offline error card + retry).
  - `recalls`: PASS (3 live sources: openFDA, NHTSA, CPSC; `suite.location` state derivation; vehicle add/remove/Enter key; stale-cache offline fallback; per-source degradation; CPSC URL scheme guard).
  - `treasury`: PASS (live FiscalData debt, rates, auctions; security-type filter; processed cache envelope shapes; stale-cache offline fallback).
  - `congress`: PASS (no-key designed state, key save & route-fulfilled live pipeline, hostile `<script>`/`<b>` title neutralization, passed-this-week filter, chamber filter, delegation + keyboard Enter sponsored bills, 403 invalid-key gate, stale-cache offline fallback).
  - `spending`: PASS (deterministic fixture boot, 15-row top cut, All-agencies + keyword filter, CA/WY state stats & null-field honesty, HTTP 500 & HTTP 429 rate-limit cards, stale-cache offline fallback, 390px zero-overflow).
- **Accessibility & Contrast Audits:**
  - `node tests/a11y-phase4-batch.mjs congress`: PASS (light & dark WCAG AA contrast, keyboard tab order, live regions).
  - `node tests/phase4-a11y-net.mjs fedregister recalls treasury`: PASS (light & dark WCAG AA contrast, labels, `aria-live`, 390px no-overflow).
- **Suite-wide smoke test (`node tests/smoke.mjs`):** `108 passed, 0 failed`.
- **Visual inspection (`tests/evidence/v5-batch-civic/`):** Verified `desktop-light` (`1440×900`) and `mobile-dark` (`390×844`) screenshots for all 6 tools (`scrollWidth <= clientWidth` on every viewport).

---

## 5. Known Issues / Follow-Ups for Phase C

- **FiscalData HeadlessChrome WAF:** As documented in `tests/interactions/treasury.mjs`, `api.fiscaldata.treasury.gov` returns HTTP 500 to requests carrying `HeadlessChrome` in `User-Agent` (real browsers and curl succeed with `200 OK` + `Access-Control-Allow-Origin: *`). No code change needed in the tool itself.
- **Federal Register publication window:** `www.federalregister.gov` publishes the current day's issue around 6:00 AM ET and does not publish on weekends/federal holidays. The new `← Prev` / `Next →` business-day stepper and `Load previous weekday` empty-state action make pre-publication and weekend browsing much smoother.

---

## 6. Requested `manifest/tools.json` Updates

No breaking changes are required in `manifest/tools.json`. During Phase C integration, the following optional capability/description enrichments can be applied if desired:
- `voting`: capabilities include multi-cycle federal election countdown and clipboard link export.
- `fedregister`: capabilities include business-day date stepping and client-side keyword search.
- `recalls`: capabilities include cross-panel keyword filtering and summary export.
- `treasury`: capabilities include security-type auction filtering and snapshot/table TSV copy.
- `congress`: capabilities include client-side bill keyword and chamber filtering.
- `spending`: capabilities include full-agency search (`Top 15` / `All agencies`) and TSV/summary copy.
