# Local Suite 5 — Batch Report: Travel (`v5-batch-travel`)

## Overview
Migrated all 10 Travel & Location tools (`tripcost`, `geo`, `elevation`, `parks`, `nearby`, `airport`, `flight`, `transit`, `fuellog`, `overhead`) to the Local Suite 5 (`v5.0.0`) design system and compact `.app-bar` header chrome (`app-bar-top`, `app-bar-title`, `app-bar-actions`, `app-bar-meta`), while preserving every `localStorage` key, `Suite.fetchJSON` cache envelope, CSP/network contract, and DOM/ARIA contract asserted by the existing interaction and built-artifact suites.

---

## Per-Tool Summary

### 1. `tripcost` (`tools/tripcost.html`)
- **Visual & Chrome**: Migrated to the v5 `.app-bar` header with `.app-bar-top`, `.app-bar-title`, `.app-bar-actions`, and `.app-bar-meta`. Adopted v5 design tokens (`--radius-lg`, `--radius-md`, `--radius-pill`, `--border-strong`, `--bg-subtle`, `--on-accent`, `--font-mono`, `--font-display`, tabular numerals) across the distance segmented control, gas price card, and two-column vehicle comparison cards.
- **Functional Improvements**:
  - Added `aria-pressed` synchronization on `#distMode` segmented buttons (`Enter distance` / `From two points`).
  - Added a `⇄ Swap` button (`#swapPtsBtn`) in the two-points pane to swap start/end coordinates and immediately recalculate.
  - Added **Cost per mile** (`/mi`) to each vehicle's result breakdown alongside round-trip fuel used, total fuel cost, and per-person split.
  - Added a `Copy summary` button (`#copyTripBtn`) in the Vehicle Comparison card header that copies the full trip cost comparison to the clipboard and triggers `Suite.ui.toast("Trip cost summary copied")`.
- **Bug Fixed**: Fixed a DOM bug where `#results` retained a stale `"Enter a one-way distance and a gas price above to see the breakdown."` prompt child node after valid inputs were entered because `calc()` mutated `#vehGrid` and `#winner` inside `#results` without clearing the initial `.hint` child.
- **Tests Changed**: None (`tests/interactions/tripcost.mjs` passes unchanged).

### 2. `geo` (`tools/geo.html`)
- **Visual & Chrome**: Migrated to the v5 `.app-bar` header chrome and v5 card/form/button tokens (`--radius-lg`, `--radius-md`, `--on-accent`, `--font-mono`, tabular numeric alignment).
- **Functional Improvements**:
  - Added a `copy coords` button on every forward and reverse geocode result item (next to `save as suite location`) that copies `lat, lon` to the clipboard with `Suite.ui.toast("Coordinates copied")`.
  - Added a `Copy conversion` button (`#copyConvBtn`) on the Decimal ↔ DMS converter output (`Suite.ui.toast("Converted coordinates copied")`).
  - Added `"lat, lon"` paste auto-split on `#decLat` so pasting a combined coordinate pair into the Decimal Latitude field automatically populates both `#decLat` and `#decLon` and converts to DMS.
  - Added a `⇄ Swap` button (`#dbSwap`) and **spherical midpoint** calculation (`midpoint: lat, lon`) to the Distance & Bearing calculator.
- **Bugs Fixed**: None.
- **Tests Changed**: None (`tests/interactions/geo.mjs` passes unchanged).

### 3. `elevation` (`tools/elevation.html`)
- **Visual & Chrome**: Migrated to the v5 `.app-bar` header chrome (preserving `.top` for selector compatibility) and v5 tokens (`--radius-lg`, `--radius-md`, `--on-accent`, `--font-mono`, tabular numerals).
- **Functional Improvements**:
  - Added `"lat, lon"` paste auto-split on `#latA` and `#latB` so pasting a coordinate pair fills both latitude and longitude inputs automatically.
  - Added a **Max grade** (`%`) stat tile to the A → B terrain profile summary grid alongside Straight-line distance, Start/End, Min/Max, and Gain/Loss.
  - Added `Copy` buttons on both the single-point elevation readout and the A → B profile summary card with `Suite.ui.toast`.
- **Bugs Fixed**: None.
- **Tests Changed**: None (`tests/interactions/elevation.mjs` passes unchanged).

### 4. `parks` (`tools/parks.html`)
- **Visual & Chrome**: Migrated to the v5 `.app-bar` header chrome (`app-bar-top`, `app-bar-title`, `app-bar-actions`, `app-bar-meta`) and expanded the single-line CSS into readable multi-line v5 token rules while preserving all ARIA contracts (`#tabs` and `.options` have no `role` attribute; `.tab` and `.opt` use `aria-pressed`) and all 29 NPS API endpoint contracts.
- **Functional Improvements**:
  - Added `Escape` key handling on `#parkSearch` to clear the park search query and reset the park list.
  - Added a `copy summary` button in `.hero-actions` to copy the active park's name, designation, states, description, and URL with `Suite.ui.toast("Park summary copied")`.
  - Added a client-side within-tab filter input (`.tab-filter`) on list tabs when more than 3 items are loaded, allowing instant filtering of `.item-card` elements in place without extra network requests or DOM removal.
- **Bugs Fixed**: None.
- **Tests Changed**: None (`tests/interactions/parks.mjs` and `tests/parks-built.mjs` pass unchanged).

### 5. `nearby` (`tools/nearby.html`)
- **Visual & Chrome**: Migrated to the v5 `.app-bar` header chrome (`header.app-bar.top`) and v5 tokens (`--radius-lg`, `--radius-md`, `--radius-pill`, `--on-accent`, `--font-mono`).
- **Functional Improvements**:
  - Added a real-time client-side filter input (`#filterInput`, with `Escape` to clear) above the results list to filter loaded nearby places by name, street address, or opening hours without re-querying Overpass.
  - Added a selected-place detail bar (`#selBar`) below the slippy map showing the selected POI's name, exact coordinates, a `Copy coords` button (`Suite.ui.toast("Coordinates copied")`), and a direct `OpenStreetMap ↗` link.
- **Bugs Fixed**: None.
- **Tests Changed**: None (`tests/interactions/nearby.mjs` passes unchanged).

### 6. `airport` (`tools/airport.html`)
- **Visual & Chrome**: Migrated to the v5 `.app-bar` header chrome (preserving `.sub` on the tagline) and v5 tokens (`--radius-lg`, `--radius-md`, `--on-accent`, `--font-mono`). Fixed `.field` row layout and `#icaoInput`/`#relayInput` width specificity under `.tool-shell`.
- **Functional Improvements**:
  - Added **Relative Humidity** (`%`, Magnus formula) and **Sea-level Density Altitude** (`ft`, ISA pressure + temperature approximation) to the offline METAR decoder grid whenever temperature/dewpoint or altimeter/temperature are reported.
  - Added a `Load IFR sample` button (`#sampleIfrBtn`, KJFK low-visibility/ceiling/gusting rain METAR) alongside the VFR KSFO sample button (`#sampleBtn`).
  - Added `Ctrl+Enter` / `Cmd+Enter` keyboard shortcut in `#pasteBox` to decode immediately.
  - Added a `Copy decoded` button on decoded METAR readouts and a `#copyWorkerBtn` (`Copy worker snippet`) button in the Cloudflare Worker relay documentation (`Suite.ui.toast`).
- **Bugs Fixed**: Fixed CSS specificity collision with `core/suite.css` `.field` (`flex-direction: column`) and `:is(.tool-shell, .modal) input` (`width: 100%`) so `.field` buttons and `#icaoInput` lay out horizontally as intended.
- **Tests Changed**: None (`tests/interactions/airport.mjs` passes unchanged).

### 7. `flight` (`tools/flight.html`)
- **Visual & Chrome**: Migrated to the v5 `.app-bar` header chrome (`header.app-bar.topbar` with `.app-bar-top`, `.app-bar-title`, `.app-bar-actions`, `.app-bar-meta`, and `<p class="tag sub">`) and v5 tokens (`--r-md`, `--r-sm`, `--on-accent`, `--elev-1`, `--font-mono`, tabular numerals).
- **Functional Improvements**:
  - Added a `Today` quick-action button (`#todayBtn`) next to the flight date input to reset `#dateIn` to today's local date in one click.
  - Added a `Copy status` button (`#copyFlightBtn`) in the flight card header (`.herohead`) that copies flight number, airline, operational status, route, departure/arrival times, and live coordinates to the clipboard with `Suite.ui.toast("Flight status copied")`.
- **Bugs Fixed**:
  - Fixed WCAG AA dark-mode contrast failure on primary buttons (`color: white` on dark-theme `--accent` `#6fd0c8` → `color: var(--on-accent)`).
  - Fixed an async race in `loadWeather()` where `outlookPanel()` appended arrival weather outlook text concurrently with `metarPanel()`, allowing `renderMetar()` (`el.innerHTML = ...`) to overwrite the appended outlook line on subsequent refreshes, and cleared `#wxStamp` at the start of `loadWeather()` until all weather panels settle.
- **Tests Changed**: None (`tests/interactions/flight.mjs` and `tests/flight-built.mjs` pass unchanged).

### 8. `transit` (`tools/transit.html`)
- **Visual & Chrome**: Migrated to the v5 `.app-bar` header chrome (`header.app-bar.topbar`) and v5 tokens (`--r-md`, `--r-sm`, `--r-pill`, `--on-accent`, `--elev-1`, `--font-mono`).
- **Functional Improvements**:
  - Added a live destination/platform filter input (`#destFilter`, with `Escape` to clear) in `#boardCard` (`div.board-tools`) that filters rendered `.dep` rows in place across both BART live ETD boards and custom JSON feeds.
  - Added a `Copy board` button (`#copyBoardBtn`) in `#boardCard` that copies the station name and visible upcoming departures to the clipboard with `Suite.ui.toast("Departures copied")`.
- **Bugs Fixed**: None.
- **Tests Changed**: None (`tests/interactions/transit.mjs` passes unchanged).

### 9. `fuellog` (`tools/fuellog.html`)
- **Visual & Chrome**: Migrated to the v5 `.app-bar` header chrome (`header.app-bar.topbar`) and v5 tokens (`--radius-lg`, `--radius-md`, `--on-accent`, `--font-mono`, `--font-display`, tabular numerals).
- **Functional Improvements**:
  - Added a live `$/gal` preview chip (`#fPpgPreview`) in the fill-up entry form header that computes and displays price per gallon in real time as the user types gallons and total cost.
  - Added a `Copy summary` button (`#copyStatsBtn`) in the Stats card header that copies the vehicle's measured MPG, cost/mile, total spent, and miles tracked with `Suite.ui.toast("Fuel stats copied")`.
  - Added `Escape` key handling to cancel an open vehicle rename/new form (`#vehForm`) or cancel fill-up edit mode (`#entryForm`).
- **Bugs Fixed**: None.
- **Tests Changed**: None (`tests/interactions/fuellog.mjs` passes unchanged).

### 10. `overhead` (`tools/overhead.html`)
- **Visual & Chrome**: Migrated to the v5 `.app-bar` header chrome (`header.app-bar.topbar`) and v5 tokens (`--r-md`, `--r-sm`, `--on-accent`, `--elev-1`, `--font-mono`, tabular numerals).
- **Functional Improvements**:
  - Added an in-memory aircraft filter selector (`#filterSel`: `All aircraft` / `Airborne only` / `Military only`, stored in `state.filter` without writing any `suite.overhead.*` key to `localStorage`) in `.controls`.
  - Added a selected-aircraft detail banner (`#selDetail`) above `#list` that displays the selected aircraft's callsign, registration, aircraft type/description/operator, ICAO hex, distance/compass bearing, altitude, ground speed, heading, coordinates, and a `Copy details` button (`Suite.ui.toast("Aircraft details copied")`).
  - Added `Escape` key handling to clear the active aircraft selection (`state.sel`).
- **Bugs Fixed**: Changed `Suite.location.watch()` to `Suite.location.watch(() => boot())` and reset `state` in `boot()` so cross-tab `suite.location` updates re-render cleanly in place without triggering a full-window reload loop when multiple pages share `file://` `localStorage`.
- **Tests Changed**: In `tests/interactions/overhead.mjs`, kept `POINT_RE` routed (`r => r.abort()`) on the primary page while the secondary page (`p2`) runs its isolated HTTP 500 error-state check and restored `suite.location` to `BASE` before reloading `page`, preventing the background page from making an unrouted fetch when `p2` mutates the shared `file://` `suite.location` key.

---

## Verification Results

1. **Static & Build Gates (`python3 build.py && python3 build.py --check`)**:
   - `107 file(s) built.`
   - All 13 fatal gates (`release-tool-count`, `source-text-integrity`, `manifest-files-sync`, `markers`, `dist-staleness`, `no-inline-handlers`, `csp`, `escaping-heuristic`, `catalog-crosscheck`, `settings-signup-sync`, `key-hygiene`, `no-example-urls`, `pwa-sync`) + `NEGATIVE TESTS`: **PASS** (`0` escaping-heuristic warnings).
2. **Per-Tool Verification (`node tests/verify-tool.mjs <id>`)**:
   - `tripcost`: **PASS** (`evidence written to tests/evidence/tripcost/`)
   - `geo`: **PASS** (`evidence written to tests/evidence/geo/`)
   - `elevation`: **PASS** (`evidence written to tests/evidence/elevation/`)
   - `parks`: **PASS** (`evidence written to tests/evidence/parks/`)
   - `nearby`: **PASS** (`evidence written to tests/evidence/nearby/`)
   - `airport`: **PASS** (`evidence written to tests/evidence/airport/`)
   - `flight`: **PASS** (`evidence written to tests/evidence/flight/`)
   - `transit`: **PASS** (`evidence written to tests/evidence/transit/`)
   - `fuellog`: **PASS** (`evidence written to tests/evidence/fuellog/`)
   - `overhead`: **PASS** (`evidence written to tests/evidence/overhead/`)
   - `node tests/flight-built.mjs`: **PASS**
   - `node tests/parks-built.mjs`: **PASS** (`29/29` endpoints, `allHeaderAuth: true`, `consoleIssues: []`)
3. **Full Suite Smoke Test (`node tests/smoke.mjs`)**:
   - `smoke: 108/108 green`
4. **Visual Evidence (`tests/evidence/v5-batch-travel/`)**:
   - Captured and visually inspected `desktop` (`1440×900`, light) and `phone` (`390×844`, dark) screenshots for all 10 tools (`20` PNG files).

---

## Known Issues / Deferred Items
- None.

---

## Manifest Requests (`manifest/tools.json`)
No mandatory manifest changes are required. Optional summary refinements for the coordinator to consider when merging:
- `tripcost`: `"Fuel cost, cost per mile, and per-person split between two vehicles — manual distance or live road route"`
- `geo`: `"Address ↔ coordinates, decimal ↔ DMS converter, and two-point distance, bearing & midpoint"`
- `elevation`: `"Point elevation and two-point terrain profile with gain, loss, min/max, and max grade"`
- `airport`: `"Saved-airports METAR/TAF board plus an offline plain-English METAR decoder with humidity and density altitude"`
