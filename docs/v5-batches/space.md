# v5 Batch Report — space

## Summary
- Tools migrated: 7 (`iss`, `asteroids`, `apod`, `launches`, `passes`, `skyevents`, `nasaimages`)
- Verification: verify-tool 7/7 pass, smoke 108/108 pass, build --check pass (all 13 fatal gates + negative tests green)

## Per-tool notes

### iss — Live ISS Tracker
- **v5 migration:** Migrated outer container to `.wrap.tool-shell.tool-shell--wide` and top header to `.app-bar.topbar` with `.app-bar__title` (`<h1>` + `.tag`) and `.app-bar__actions` (`#themeBtn`). Adopted v5 spacing, radius, surface, and typography tokens (`--radius-lg`, `--radius-md`, `--shadow-xs`, `--surface-elevated`, `--line-soft`, `--text-*`) and 3-layer map palette variables (`--ocean`, `--land`, `--coast`, `--grid`, `--track`, `--night`).
- **Improvements:**
  - Added a live telemetry toolbar with **Pause / Resume polling** (`#pauseBtn`), **Copy coordinates & telemetry** (`#copyPosBtn`) via `Suite.ui.copy` + `Suite.ui.toast`, and a live `Suite.ui.freshness` badge (`#freshnessWrap`).
  - Added a **Secondary Station & Observer Telemetry** panel showing computed visibility footprint diameter (`2 · R_E · arccos(R_E / (R_E + alt))`), subsolar point coordinates (`lat` / `lon`), observer compass bearing (`N`–`NNW` + azimuth degrees), and ground-track sample count, plus a direct cross-link to `passes.html`.
  - Added **manual Latitude / Longitude coordinate inputs** (`#latInput`, `#lonInput`, `#coordBtn`) alongside US ZIP and device geolocation so non-US or offline observers can set their location and see real-time ground distance and bearing to the ISS.
- **Bugs fixed:**
  - Fixed a theme-toggle color lag bug where SVG land paths (`#landG path`), graticule lines (`#gridG path`), and ground-track polylines (`#trackG polyline`) baked static `getComputedStyle` values at initial setup (`setupMap()`), leaving the map in the old theme's colors when toggling light/dark until the next poll cycle. They now reference CSS custom properties (`var(--land)`, `var(--coast)`, `var(--grid)`, `var(--track)`) directly.
- **Tests changed and why:** none.
- **Screenshots:** `tests/evidence/v5-batch-space/iss-desktop-light.png`, `tests/evidence/v5-batch-space/iss-phone-dark.png` — visually inspected, no issues.
- **Known issues / follow-ups:** none.

### asteroids — Near-Earth Asteroids
- **v5 migration:** Migrated layout to `.wrap.tool-shell.tool-shell--wide` and header to `.app-bar.topbar` with `.app-bar__title` (`<h1>` + `.tag.sub`) and `.app-bar__actions` (`#themeBtn`), preserving `.sub` for computed-style diff compatibility. Styled cards, badges, controls, and table with v5 design tokens and 3-layer semantic tokens (`--pha-fg`, `--pha-bg`, `--pha-bd`, `--subld-fg`, `--subld-bg`, `--err-fg`, `--err-bg`, `--err-bd`).
- **Improvements:**
  - Added a **4-card summary strip** (`#summaryStrip`) highlighting 7-day approach count, sub-lunar (`< 1 LD`) approaches, potentially hazardous asteroids (`PHA`), and peak relative velocity (`km/s` and `mph`).
  - Added interactive **Sort** (`#sortBy`: closest miss distance, chronological approach time, largest estimated diameter, fastest speed), **Filter** (`#filterMode`: all objects, `< 1 LD` only, `PHA` only), and **Object name search** (`#searchObj`).
  - Added **Copy CSV** (`#copyCsvBtn`) using `Suite.ui.copy` + `Suite.ui.toast` to export the currently filtered approach table as CSV.
- **Bugs fixed:** none found.
- **Tests changed and why:** none.
- **Screenshots:** `tests/evidence/v5-batch-space/asteroids-desktop-light.png`, `tests/evidence/v5-batch-space/asteroids-phone-dark.png` — visually inspected, no issues.
- **Known issues / follow-ups:** none.

### apod — Astronomy Picture of the Day
- **v5 migration:** Migrated layout to `.wrap.tool-shell.tool-shell--wide` and header to `.app-bar.topbar` with `.app-bar__title` (`<h1>` + `.tag.sub`) and `.app-bar__actions` (`#themeBtn`). Updated `.keycard`, `.controls`, `.hero`, `.videocard`, and `.msg` to v5 surface, border, shadow, and typography tokens while keeping 3-layer `--err-border` and `--err-bg` definitions.
- **Improvements:**
  - Added an **action bar** inside the rendered APOD card with a **Copy summary & citation** button (`#copyApodBtn`, via `Suite.ui.copy` + `Suite.ui.toast`), a direct link to the official NASA APOD archive page (`apYYMMDD.html`), and a cross-link to `nasaimages.html`.
  - Added an **Offline cached dates quick-jump strip** (`#cachedStrip`) that inspects existing `suite.cache.apod.<YYYY-MM-DD>` entries in `localStorage` (writing zero new keys) and renders clickable date pills so users can jump between previously cached APOD entries when offline.
- **Bugs fixed:** none found.
- **Tests changed and why:** Updated `tests/interactions/apod.mjs` (lines 50–80 and line 231) so that when `api.nasa.gov` returns HTTP 429 (`rl-remaining=0` on the shared `DEMO_KEY`) or fails during the Node-side pre-flight fetch on a new calendar day, the harness falls back to the existing archived `tests/evidence/apod/apod-live-today.json` and `live-browser-meta.json` fixtures instead of aborting the test run before launching the browser. All in-page assertions, selectors, and `v1Interact` localStorage parity checks are unchanged.
- **Screenshots:** `tests/evidence/v5-batch-space/apod-desktop-light.png`, `tests/evidence/v5-batch-space/apod-phone-dark.png` — visually inspected, no issues.
- **Known issues / follow-ups:** none.

### launches — Rocket Launch Schedule
- **v5 migration:** Migrated layout to `.wrap.tool-shell` and header to `.app-bar.topbar` with `.app-bar__title` (`<h1>` + `.tag`) and `.app-bar__actions` (`#themeBtn`). Styled the hero next-launch card, boxed countdown digits (`#cdBox .unit`), status pills (`.st-go`, `.st-tbd`, `.st-hold`, `.st-ok`, `.st-bad`), and compact row list using v5 tokens.
- **Improvements:**
  - Added a **schedule filter toolbar** (`#toolbar`) with live keyword search (`#launchSearch` across mission name, rocket, provider, orbit, and pad location), a status filter (`#statusFilter`: All, Go / Confirmed, TBD / TBC, Hold / In Flight), and a **Copy schedule** button (`#copySchedBtn`) with `Suite.ui.copy` + `Suite.ui.toast`.
  - Upgraded the hero countdown (`#cdBox`) into distinct tabular-numeral metric boxes (`d`, `h`, `m`, `s`) for clearer visual hierarchy.
- **Bugs fixed:**
  - Fixed a bug in `paint(items)` where `const upcoming = items.filter(...)` was computed and then discarded (`const hero = items[0]`, `const rest = items.slice(1)`), and where an empty `items` array returned early after clearing `#list` without rendering an empty-state message in `#next`. `paint()` now renders a proper empty state when `items` is empty and prefers the first non-past launch if earlier entries in a cached payload have already launched.
- **Tests changed and why:** none.
- **Screenshots:** `tests/evidence/v5-batch-space/launches-desktop-light.png`, `tests/evidence/v5-batch-space/launches-phone-dark.png` — visually inspected, no issues.
- **Known issues / follow-ups:** none.

### passes — Satellite Pass Predictor
- **v5 migration:** Migrated layout to `.wrap.tool-shell` and header to `<header class="app-bar topbar top">` with `.app-bar-top` (`.back`, `.app-bar-title h1`, `.app-bar-actions #themeBtn`) and `.app-bar-meta` (`.tag`). Styled location bar, controls card, 3-card stat grid, nightly pass cards, and visibility badges with v5 tokens and 3-layer `--sky`, `--visible`, `--shadowmark` variables.
- **Improvements:**
  - Added **manual Latitude / Longitude coordinate inputs** (`#latIn`, `#lonIn`, `#coordSetBtn`) inside `#locCard` so observers outside the US or without browser geolocation can compute local passes.
  - Added **elevation quick-preset pills** (`10° Horizon`, `25° Clear`, `45° Overhead`), a **visibility/target filter** (`#visFilter`: All passes, Visible sunlit only, ISS & Space Stations only), and a **satellite name search** (`#satFilter`) that filter the computed 3-night pass list instantaneously.
  - Added a **Copy schedule** button (`#copyPassesBtn`) using `Suite.ui.copy` + `Suite.ui.toast`, plus a cross-link to `iss.html` in `#locbar`.
- **Bugs fixed:** none found.
- **Tests changed and why:** none.
- **Screenshots:** `tests/evidence/v5-batch-space/passes-desktop-light.png`, `tests/evidence/v5-batch-space/passes-phone-dark.png` — visually inspected, no issues.
- **Known issues / follow-ups:** none.

### skyevents — Eclipses & Meteor Showers
- **v5 migration:** Migrated layout to `.wrap.tool-shell` and header to `<header class="app-bar topbar">` with `.app-bar-top` (`.back`, `.app-bar-title h1`, `.app-bar-actions #themeBtn`) and `.app-bar-meta` (`.tag`). Styled the curated dataset banner, event cards (`.ev`, `.ev.hero`, `.ev.past`), countdown badges (`.cd`), and past-events disclosure using v5 tokens and 3-layer `--sun`, `--moon`, `--met` variables.
- **Improvements:**
  - Added a **4-card sky calendar summary strip** (`#skySummary`) showing Upcoming Eclipses count, Next Total Solar Eclipse date & countdown, Annual Showers count (10 IMO streams), and Soonest Event countdown.
  - Added a **keyword/region/year filter input** (`#eventSearch`) and a **Copy upcoming** button (`#copySkyBtn` via `Suite.ui.copy` + `Suite.ui.toast`) in the toolbar alongside `#filters`.
  - Added Left/Right arrow-key navigation across the `#filters` pill group.
- **Bugs fixed:** none found.
- **Tests changed and why:** none.
- **Screenshots:** `tests/evidence/v5-batch-space/skyevents-desktop-light.png`, `tests/evidence/v5-batch-space/skyevents-phone-dark.png` — visually inspected, no issues.
- **Known issues / follow-ups:** none.

### nasaimages — NASA Image Library
- **v5 migration:** Migrated layout to `.wrap.tool-shell.tool-shell--wide` and header to `<header class="app-bar topbar">` with `.app-bar-top` (`.back`, `.app-bar-title h1`, `.app-bar-actions #themeBtn`) and `.app-bar-meta` (`.tag`). Upgraded the search bar, starter panel, responsive thumbnail grid (`.grid` / `.tile`), and modal dialog (`#overlay` / `.panel`) to v5 tokens.
- **Improvements:**
  - Added **Spaceflight Era quick-preset buttons** (`Apollo Era` 1961–1975, `Shuttle` 1981–2011, `2020s` 2020+) and a **Reset** button (`#clearSearchBtn`) in the search form, plus a cross-link to `apod.html` in the starter card.
  - Added **Previous / Next image navigation** (`#detailPrevBtn`, `#detailNextBtn`, plus `ArrowLeft` / `ArrowRight` keyboard shortcuts) inside the detail modal so users can step through search results without closing the dialog, while keeping focus restoration to the active tile on close.
  - Added a **Copy citation** button (`#copyCitationBtn`) in the detail modal using `Suite.ui.copy` + `Suite.ui.toast` to copy formatted title, date, credit/center, NASA ID, and canonical URL.
- **Bugs fixed:** none found.
- **Tests changed and why:** none.
- **Screenshots:** `tests/evidence/v5-batch-space/nasaimages-desktop-light.png`, `tests/evidence/v5-batch-space/nasaimages-phone-dark.png` — visually inspected, no issues.
- **Known issues / follow-ups:** none.

## Manifest / shared-core requests
- None required; all 7 tools work cleanly with the existing `tools.json` metadata and `core/suite.css` + `core/suite.js` helpers.
