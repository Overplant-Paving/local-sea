# Local Suite 5 — Phase B Batch Report: `sky` (Weather, Sky & Environment)

- **Branch**: `v5-batch-sky`
- **Worktree**: `/home/intelligence-zero/work/ls5-wt/sky`
- **Tools migrated (11)**: `almanac`, `alerts`, `radar`, `air`, `spaceweather`, `tides`, `marine`, `normals`, `weatherhistory`, `tropical`, `discussion`

---

## Verification & Gate Summary

- **`python3 build.py && python3 build.py --check`**: All 13 gates pass (`release-tool-count`, `source-text-integrity`, `manifest-files-sync`, `markers`, `dist-staleness`, `no-inline-handlers`, `csp`, `escaping-heuristic`, `catalog-crosscheck`, `settings-signup-sync`, `key-hygiene`, `no-example-urls`, `pwa-sync` + negative tests) with zero warnings.
- **`node verify-tool.mjs <id>` (all 11 tools)**: All 11 pass with zero console/page errors, full v1 localStorage key parity, and deterministic/live interaction coverage.
- **Cross-tab & smoke checks**: `node tests/location-cross-tab.mjs`, `node tests/smoke.mjs`, and `git diff --check` pass.
- **Visual & responsive audit**: Captured and visually inspected `1440×900` (desktop light) and `390×844` (mobile dark) screenshots for all 11 tools in `tests/evidence/v5-batch-sky/` with `document.documentElement.scrollWidth <= document.documentElement.clientWidth` verified at both viewports.

---

## Per-Tool Migration & Enhancement Summary

### 1. `almanac` — Sun & Moon Almanac (`tools/almanac.html`)
- **Visual migration**: Wrapped in `.tool-shell.tool-shell--wide.wrap` and `.app-bar` (`.app-bar-top` + `.app-bar-title` + `.app-bar-actions`); migrated surface, border, and typography tokens to `core/suite.css` v5 (`--bg-elevated`, `--bg-subtle`, `--text-primary`, `--text-secondary`, `--border-subtle`, `--accent`, `--on-accent`, `--font-mono`, `tabular-nums`); fixed `#sunArc` SVG `rise`/`set` label positioning (`y=114`, `dx=±8`) so labels never collide with sunrise/sunset times.
- **Functional & UX improvements**:
  - Added **Previous / Next day** buttons (`#prevDayBtn`, `#nextDayBtn`) and `[` / `]` keyboard shortcuts alongside `#dateIn` and `#todayBtn`.
  - Added **Copy summary** (`#copyBtn`) to copy a clean plain-text daily sun/moon almanac summary to the clipboard.
  - Added **solar noon peak altitude** (`°`) and **daily daylight delta** (`±Xm Ys` vs. yesterday) in `#sunKeyRows`, plus a live/peak solar altitude badge (`#sunAltNow`) in the Sun card header.
  - Added **offline manual coordinate entry** (`#latIn`, `#lonIn`, `#coordBtn`) to `#firstrun` so this 100%-local-math tool works completely offline without requiring a ZIP lookup.
- **Verification**: `verify-tool.mjs almanac` PASS (zero console/page errors, localStorage parity match).
- **Evidence**:
  - `tests/evidence/v5-batch-sky/almanac-desktop-light.png`
  - `tests/evidence/v5-batch-sky/almanac-mobile-dark.png`

### 2. `alerts` — Severe Weather Alert Board (`tools/alerts.html`)
- **Visual migration**: Migrated to `.tool-shell.wrap` and `.app-bar` with responsive mobile wrapping; mapped cards, severity banners, badges, and collapsible `<details class="alert">` cards to v5 tokens while preserving the WCAG AA light/dark severity color pairs (`--extreme`, `--severe`, `--moderate`, `--minor`, `--unknown`, `--clear`, `--sev-ink`).
- **Functional & UX improvements**:
  - Added **Refresh** (`#refreshBtn`) and **Copy** (`#copyAlertsBtn`) actions in `.app-bar-actions`.
  - Added **Expand all** (`#expandAllBtn`) and **Collapse all** (`#collapseAllBtn`) controls inside the active-alert summary banner when alerts are present.
  - Added **manual coordinate fallback** (`#latIn`, `#lonIn`, `#coordGo`) in the location card alongside ZIP and geolocation.
- **Verification**: `verify-tool.mjs alerts` PASS (zero console/page errors, localStorage parity match).
- **Evidence**:
  - `tests/evidence/v5-batch-sky/alerts-desktop-light.png`
  - `tests/evidence/v5-batch-sky/alerts-mobile-dark.png`

### 3. `radar` — Radar & Satellite Viewer (`tools/radar.html`)
- **Visual migration**: Migrated to `.tool-shell.tool-shell--wide.wrap` and `.app-bar`; styled `.tabs`, `.viewer`, `.imgwrap`, and `.caption` with v5 tokens and tabular numerals.
- **Functional & UX improvements**:
  - Added **Nearest (`#nearestBtn`)** quick-jump button in the radar station bar to snap back to the closest NEXRAD station for the active `suite.location`.
  - Added **Copy URL** (`#copyUrlBtn`) in `.app-bar-actions` to copy the current NWS RIDGE radar or NOAA GOES loop URL.
  - Added keyboard shortcuts (`1` Radar loop, `2` GOES satellite, `R` Refresh) when focus is not inside an input/select.
  - Added **manual coordinate fallback** (`#latIn`, `#lonIn`, `#coordGo`) in the location setup card.
- **Verification**: `verify-tool.mjs radar` PASS (zero console/page errors, localStorage parity match, `"13"` string product preservation verified).
- **Evidence**:
  - `tests/evidence/v5-batch-sky/radar-desktop-light.png`
  - `tests/evidence/v5-batch-sky/radar-mobile-dark.png`

### 4. `air` — Air Quality & UV Panel (`tools/air.html`)
- **Visual migration**: Migrated to `.tool-shell.tool-shell--wide.wrap` and `.app-bar`; updated `.grid2`, `.panel`, `.polls`, `.uv-hero`, and `.outlook` bars to v5 tokens while preserving the EPA AQI color bands (`BANDS`) and UV bands (`UVBANDS`).
- **Functional & UX improvements**:
  - Added **Refresh** (`#refreshBtn`, bypasses cache via `purgeLocCaches()` + `load(loc)`) and **Copy** (`#copyAirBtn`) buttons in `.app-bar-actions`.
  - Added an **EPA PM2.5 standard reference line** (`.sub-meta`) below the pollutant grid comparing current PM2.5 against the 12 µg/m³ annual and 35 µg/m³ 24-hour standards.
  - Added **manual coordinate fallback** (`#latIn`, `#lonIn`, `#coordGo`) in the first-run location card.
- **Verification**: `verify-tool.mjs air` PASS (zero console/page errors, EPA/UV band checks and localStorage parity match).
- **Evidence**:
  - `tests/evidence/v5-batch-sky/air-desktop-light.png`
  - `tests/evidence/v5-batch-sky/air-mobile-dark.png`

### 5. `spaceweather` — Space Weather & Aurora Station (`tools/spaceweather.html`)
- **Visual migration**: Migrated to `.tool-shell.tool-shell--wide.wrap` and `.app-bar`; updated `.aurora`, `.gauge`, `.spark`, `.wind`, and `.scales` cards to v5 tokens while preserving the Kp severity ramp (`--quiet`, `--unsettled`, `--minor`, `--storm`, `--severe`).
- **Functional & UX improvements**:
  - Added **Refresh** (`#refreshBtn`, purges `suite.cache.spaceweather*` and reloads) and **Copy** (`#copySwBtn`) buttons in `.app-bar-actions`.
  - Added an **equatorward aurora horizon latitude chip** (`.oval-chip`, e.g., `Horizon oval: ≥64.5° lat`) in the aurora verdict banner based on the current Kp index.
  - Added **manual coordinate fallback** (`#latIn`, `#lonIn`, `#coordGo`) in the first-run location card.
- **Verification**: `verify-tool.mjs spaceweather` PASS (zero console/page errors, Kp/G-level/aurora checks and localStorage parity match).
- **Evidence**:
  - `tests/evidence/v5-batch-sky/spaceweather-desktop-light.png`
  - `tests/evidence/v5-batch-sky/spaceweather-mobile-dark.png`

### 6. `tides` — Tides & Currents Board (`tools/tides.html`)
- **Visual migration**: Migrated to `.tool-shell.tool-shell--wide.wrap` and `.app-bar`; updated `.stationbar`, `#tideChart` container, `.now-strip`, `.events`, `.watertemp`, and `.modal` picker to v5 tokens.
- **Functional & UX improvements**:
  - Added **Refresh** (`#refreshBtn`) and **Copy** (`#copyTidesBtn`) buttons in `.app-bar-actions`.
  - Added a **daily tidal range readout** (`Range X.X ft`) to `.now-strip` computed from the day's high/low tide predictions.
  - Added a **live station search filter** (`#stFilter`) inside the station picker modal to filter stations by name, state, or NOAA CO-OPS station ID.
- **Verification**: `verify-tool.mjs tides` PASS (zero console/page errors, localStorage parity match).
- **Evidence**:
  - `tests/evidence/v5-batch-sky/tides-desktop-light.png`
  - `tests/evidence/v5-batch-sky/tides-mobile-dark.png`

### 7. `marine` — Buoy & Marine Conditions (`tools/marine.html`)
- **Visual migration**: Migrated to `.tool-shell.tool-shell--wide.wrap` and `.app-bar`; updated `.locbar`, `.hero .tile` cards, `#waveChart` card, `.ndbc` link-out card, and `#firstrun` to v5 tokens.
- **Functional & UX improvements**:
  - Added **Refresh** (`#refreshBtn`) and **Copy** (`#copyMarineBtn`) buttons in `.app-bar-actions`.
  - Added a **3-day wave height range summary** (`3-day range: X.X–Y.Y ft`) in the wave chart card header.
  - Added **manual coordinate fallback** (`#latIn`, `#lonIn`, `#coordBtn`) to `#firstrun`.
- **Verification**: `verify-tool.mjs marine` PASS (zero console/page errors, localStorage parity match).
- **Evidence**:
  - `tests/evidence/v5-batch-sky/marine-desktop-light.png`
  - `tests/evidence/v5-batch-sky/marine-mobile-dark.png`

### 8. `normals` — Climate Normals Comparator (`tools/normals.html`)
- **Visual migration**: Migrated to `.tool-shell.tool-shell--wide.wrap` and `.app-bar`; updated `.stationbar`, `.verdict`, `.compare .cmp` tiles, `#yearChart` card, and `.modal` station picker to v5 tokens.
- **Functional & UX improvements**:
  - Added **Refresh** (`#refreshBtn`) and **Copy** (`#copyNormalsBtn`) buttons in `.app-bar-actions`.
  - Added **annual warmest normal high and lowest normal low** (`Peak normal high: XX° (MM-DD) · Lowest normal low: YY° (MM-DD)`) to the yearly chart header.
  - Added a **live station search filter** (`#stFilter`) in the station picker modal to filter embedded GHCND stations by city, state, or station ID.
- **Verification**: `verify-tool.mjs normals` PASS (zero console/page errors, NCEI + ERA5 archive fallback + localStorage parity match).
- **Evidence**:
  - `tests/evidence/v5-batch-sky/normals-desktop-light.png`
  - `tests/evidence/v5-batch-sky/normals-mobile-dark.png`

### 9. `weatherhistory` — Weather Time Machine (`tools/weatherhistory.html`)
- **Visual migration**: Migrated to `.tool-shell.wrap` and `.app-bar`; styled `#dayCard`, `.stats .stat` tiles, `#ctxCard` / `#ctxChart`, and `.place-opt` results with v5 tokens; hid empty `.res` / `.err` containers via `:empty { display: none }`.
- **Functional & UX improvements**:
  - Added **quick date-stepping buttons** (`#prevYrBtn` `−1 yr`, `#prevDayBtn` `−1 day`, `#nextDayBtn` `+1 day`, `#nextYrBtn` `+1 yr`) clamped to `[1940-01-01, maxDateISO()]` for rapid multi-year or day-by-day exploration.
  - Added **Copy** (`#copyHistBtn`) in `.app-bar-actions` to copy the selected date's historical weather and 10-year context summary.
- **Verification**: `verify-tool.mjs weatherhistory` PASS (zero console/page errors, all deterministic ERA5 + geocoding assertions pass).
- **Evidence**:
  - `tests/evidence/v5-batch-sky/weatherhistory-desktop-light.png`
  - `tests/evidence/v5-batch-sky/weatherhistory-mobile-dark.png`

### 10. `tropical` — Tropical Cyclone Outlook (`tools/tropical.html`)
- **Visual migration**: Upgraded to `.tool-shell.tool-shell--wide.wrap` and `.app-bar` with a **2-column side-by-side `.basins` grid** (`grid-template-columns: 1fr 1fr`, collapsing to `1fr` below `780px`) so Atlantic and Eastern/Central Pacific outlooks can be read side-by-side on desktop; mapped cards, `.prodtext`, `.banner`, and `.alert` elements to v5 tokens.
- **Functional & UX improvements**:
  - Added **Refresh** (`#refreshBtn`, clears `suite.cache.tropical.*` and re-runs `loadOutlooks()` + `loadAlerts()`) and **Copy** (`#copyTropBtn`) buttons in `.app-bar-actions`.
- **Verification**: `verify-tool.mjs tropical` PASS (zero console/page errors, all basin-bucketing, percent-tier, alert-filtering, and offline-stale checks pass).
- **Evidence**:
  - `tests/evidence/v5-batch-sky/tropical-desktop-light.png`
  - `tests/evidence/v5-batch-sky/tropical-mobile-dark.png`

### 11. `discussion` — Forecast Discussion Reader (`tools/discussion.html`)
- **Visual migration**: Migrated to `.tool-shell.wrap` and `.app-bar`; styled `#metaCard`, `.office` CWA chip, `#afd details` collapsible sections, and `.sec-body pre` tables with v5 tokens.
- **Functional & UX improvements**:
  - Added **Refresh** (`#refreshBtn`, purges `suite.cache.discussion.list.*` and reloads) and **Copy** (`#copyAfdBtn`) buttons in `.app-bar-actions`.
  - Added **Expand all** (`#expandAllBtn`) and **Collapse all** (`#collapseAllBtn`) buttons in `.picker` so readers can open or collapse all AFD sections with one click.
  - Added a collapsible **Common NWS AFD abbreviations** glossary (`details.glossary`) explaining `CWA/WFO`, `PoP/QPF`, `VFR/MVFR/IFR`, `SCA/Gale`, and `CAA/WAA`.
- **Verification**: `verify-tool.mjs discussion` PASS (zero console/page errors, all section-parsing, table-preserving, 500/429 error-card, and offline-stale checks pass).
- **Evidence**:
  - `tests/evidence/v5-batch-sky/discussion-desktop-light.png`
  - `tests/evidence/v5-batch-sky/discussion-mobile-dark.png`

---

## Cross-Cutting Notes for Phase C

1. **`.app-bar` + `.app-bar-top` Mobile Wrapping**: When tools place action buttons (`Refresh`, `Copy`) in `.app-bar-actions` alongside the auto-injected favorite (`☆`) and theme (`◐`) buttons, `.app-bar-top` benefits from `@media (max-width: 600px) { .app-bar-top { flex-wrap: wrap; } .app-bar-title { flex: 1 1 60%; } .app-bar-actions { margin-left: auto; } }` so long tool titles never truncate to 3–4 characters at `390px` width. Consider promoting this responsive rule into `core/suite.css` in Phase C.
2. **`.res:empty` in `core/suite.css`**: `core/suite.css` styles `.res` with padding, background, and border; tools that use `<div class="res"></div>` as an initially empty search-results container (like `weatherhistory`) benefit from `.res:empty { display: none; }`.
