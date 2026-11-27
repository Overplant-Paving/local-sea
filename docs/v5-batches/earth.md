# Local Suite 5 — Batch Report: Earth & Hazards (`v5-batch-earth`)

**Branch:** `v5-batch-earth`
**Tools Migrated (8):** `quakes`, `rivers`, `flood`, `wildfire`, `drought`, `volcano`, `snow`, `wildlife`

---

## 1. Summary of Visual & Functional Changes per Tool

### `quakes` — Earthquake Monitor ([tools/quakes.html](../../tools/quakes.html))
- **v5 Shell & Chrome:** Migrated to `.tool-shell.tool-shell--wide.wrap` with `.app-bar.topbar` (`.app-bar-top` + `.app-bar-meta`), semantic v5 surface/text/border/severity tokens, and responsive mobile header wrapping.
- **Situational Controls & Presets:** Added quick magnitude/radius preset chips (`All near me · M2.5+ · 500 km`, `Felt regionally · M4.0+ · 1,500 km`, `Significant · M5.5+ · Global`), live place substring filter (`#placeSearch`), sort selector (`#sortSel`: newest, largest magnitude, nearest, shallowest), manual refresh (`#refreshBtn`), plain-text clipboard summary (`#copyBtn`), and keyboard shortcuts (`/` to focus search, `R` to refresh).
- **Interactive World Grid & List:** Clicking any plotted quake circle on the equirectangular SVG map highlights and scrolls to its corresponding list row; tabular numbers (`font-variant-numeric: tabular-nums`) enforced on magnitudes, depths, distances, and timestamps. Setup form accepts both 5-digit U.S. ZIP codes and `lat, lon` coordinate pairs.

### `rivers` — River & Streamflow Gauges ([tools/rivers.html](../../tools/rivers.html))
- **v5 Shell & Chrome:** Migrated to `.tool-shell.tool-shell--wide.wrap` and `.app-bar.topbar`, v5 elevation surfaces, and tabular numeric discipline across discharge (`ft³/s`), stage (`ft`), and distance readouts.
- **KPI Strip & Filtering:** Added a 4-tile situational summary strip (`#statsRow`: nearby gauges count, peak discharge & station, highest stage & station, starred gauges count), live station/ID filter (`#gaugeSearch`), sort selector (`#sortSel`: nearest, highest flow, highest stage, name A–Z), parameter filter (`#paramSel`: all gauges, has discharge, has stage), manual refresh (`#refreshBtn`), plain-text clipboard summary (`#copyBtn`), keyboard shortcuts (`/` and `R`), and `lat, lon` support in setup.

### `flood` — Flood Risk & Conditions ([tools/flood.html](../../tools/flood.html))
- **v5 Shell & Chrome:** Migrated to `.tool-shell.tool-shell--wide.wrap` and `.app-bar.topbar`, v5 surface/border/radius tokens, and tabular numeric readouts on coordinates, base flood elevations, and river gauge stages.
- **Productivity Upgrades:** Added one-click screening summary copy (`#copyBtn`), 6-decimal coordinate copy button (`#copyCoordBtn`) in the location header, and keyboard shortcuts (`/` to focus location input, `R` to force-refresh live alerts and gauges).
- **Strict Contract Preservation:** Preserved all 4 live government endpoints (Census geocoder, FEMA NFHL Layers 28 & 3, NWS active flood alerts, NOAA NWPS gauges + per-gauge stageflow), exact 24 deterministic test scenarios (`tests/flood-built.mjs`), and exact `[aria-live]` region count (`2`).

### `wildfire` — Wildfire Watchboard ([tools/wildfire.html](../../tools/wildfire.html))
- **v5 Shell & Chrome:** Migrated to `.tool-shell.tool-shell--wide.wrap` and `.app-bar.topbar`, v5 hazard/caution/ok badge semantics, and tabular numeric acreage, containment percentage, and distance readouts.
- **Filtering & Quick Radius Chips:** Added quick radius preset chips (`100 km`, `250 km`, `500 km`, `800 km`) synchronized with the range slider (`#rad`), incident type/containment filter (`#typeFilter`: all incidents, wildfires only / exclude Rx, uncontained `< 100%`, `100+ acres`), incident/state search (`#fireSearch`), manual refresh (`#refreshBtn`), plain-text clipboard summary (`#copyBtn`), keyboard shortcuts (`/` and `R`), and `lat, lon` setup support.

### `drought` — Drought Monitor ([tools/drought.html](../../tools/drought.html))
- **v5 Shell & Chrome:** Migrated to `.tool-shell.tool-shell--wide.wrap` and `.app-bar.topbar`, preserving official USDM D0–D4 severity palette (`#facc15`, `#f59e0b`, `#ea580c`, `#dc2626`, `#7f1d1d`) alongside v5 card and typography tokens.
- **52-Week Analytics & Interactive Inspector:** Added a 4-tile 52-week summary strip (`#statsStrip`: weeks in D1–D4 drought, 52-week peak severity & date, year-over-year category delta, and county FIPS code), interactive click/keyboard inspection on all 52 weekly trend bars (`#weekDetail`), a USDM intensity scale & typical impacts reference grid (`#impacts`) highlighting the county's active category, manual refresh (`#refreshBtn`), clipboard summary (`#copyBtn`), keyboard shortcuts (`/` and `R`), and `lat, lon` setup support.

### `volcano` — Volcano Status Board ([tools/volcano.html](../../tools/volcano.html))
- **v5 Shell & Chrome:** Migrated to `.tool-shell.tool-shell--wide.wrap` and `.app-bar.topbar`, v5 card layout, and aviation color-code badge semantics (`RED`/`WARNING`, `ORANGE`/`WATCH`, `YELLOW`/`ADVISORY`, `GREEN`/`NORMAL`).
- **Situational Summary & Filtering:** Added a 4-tile summary strip (`#statsStrip`: elevated volcano count, highest aviation color code, active observatories count, and distance in miles to the nearest elevated volcano), live search by volcano or observatory (`#vSearch`), aviation color-code filter (`#colorFilter`), manual refresh (`#refreshBtn`), clipboard summary (`#copyBtn`), and keyboard shortcuts (`/` and `R`).

### `snow` — Snowpack & SNOTEL ([tools/snow.html](../../tools/snow.html))
- **v5 Shell & Chrome:** Migrated to `.tool-shell.tool-shell--wide.wrap` and `.app-bar.topbar`, v5 card elevation, and tabular numeric discipline for snow depth (`in`), SWE (`in`), elevation (`ft`), and percent-of-median readouts.
- **Snowpack KPI Strip & Station Controls:** Added a 4-tile snowpack summary strip (`#snowStats`: deepest snowpack station, highest SWE station, average % of median SWE across reporting stations, and highest station elevation), live station search (`#stSearch`), sort selector (`#stSort`: nearest first, deepest snowpack, highest SWE, highest elevation), manual refresh (`#refreshBtn`), clipboard summary (`#copyBtn`), keyboard shortcuts (`/` and `R`), and `lat, lon` setup support.

### `wildlife` — Wildlife Sightings Nearby ([tools/wildlife.html](../../tools/wildlife.html))
- **v5 Shell & Chrome:** Migrated to `.tool-shell.tool-shell--wide.wrap` and `.app-bar.topbar`, v5 observation cards with aspect-ratio-locked photo frames, and tabular distance/timestamp metadata.
- **Taxonomic Filtering & Search:** Added live species/scientific name search (`#obsSearch`), taxonomic group filter (`#taxonFilter`: All taxa, Birds `Aves`, Plants `Plantae`, Insects & Arthropods `Insecta`/`Arachnida`, Mammals `Mammalia`, Reptiles & Amphibians `Reptilia`/`Amphibia`, Fungi `Fungi`) alongside the Research-grade toggle (`#rgSwitch`), manual refresh (`#refreshBtn`), clipboard summary (`#copyBtn`), keyboard shortcuts (`/` and `R`), and `lat, lon` setup support.

---

## 2. Verification & Gate Status

- **Build & Fatal Gates (`python3 build.py && python3 build.py --check`):**
  - All 107 files built; all 13 fatal gates (`release-tool-count`, `source-text-integrity`, `manifest-files-sync`, `markers`, `dist-staleness`, `no-inline-handlers`, `csp`, `escaping-heuristic`, `catalog-crosscheck`, `settings-signup-sync`, `key-hygiene`, `no-example-urls`, `pwa-sync`) **PASS**.
- **Per-Tool Verification (`node tests/verify-tool.mjs <id>`):**
  - `quakes`: **PASS** (0 console errors, 0 page errors, localStorage parity match, no horizontal overflow)
  - `rivers`: **PASS** (0 console errors, 0 page errors, localStorage parity match, no horizontal overflow)
  - `wildfire`: **PASS** (0 console errors, 0 page errors, localStorage parity match, no horizontal overflow)
  - `drought`: **PASS** (0 console errors, 0 page errors, localStorage parity match, no horizontal overflow)
  - `volcano`: **PASS** (0 console errors, 0 page errors, localStorage parity match, no horizontal overflow)
  - `snow`: **PASS** (0 console errors, 0 page errors, localStorage parity match, no horizontal overflow)
  - `wildlife`: **PASS** (0 console errors, 0 page errors, localStorage parity match, no horizontal overflow)
- **Dedicated Built-Artifact Suite (`node tests/flood-built.mjs`):**
  - `flood`: **PASS** (all 24 deterministic FEMA/NWS/NWPS/Census scenarios green, 0 console/page errors, `aria-live` count = 2, responsive layout verified at `1280×800` and `375×667`).
- **Shared Suite Tests:**
  - `node tests/smoke.mjs`: **108/108 PASS**
  - `node tests/location-cross-tab.mjs`: **PASS**
- **Visual Evidence (`tests/evidence/v5-batch-earth/`):**
  - Captured and visually inspected all 16 screenshots (`<id>-desktop-light.png` at `1440×900` and `<id>-phone-dark.png` at `390×844` for all 8 tools). All 16 viewports verified with `scrollWidth === clientWidth` (zero horizontal overflow).

---

## 3. Known Concerns

- None. All live upstream APIs (USGS FDSN/VHP, USGS NWIS, FEMA NFHL, NWS Alerts, NOAA NWPS, NIFC WFIGS, FCC Area API, USDM County Statistics, USDA AWDB SNOTEL, iNaturalist v1, and optional eBird v2) have graceful offline/stale-cache fallback banners and zero console errors when offline or rate-limited.
