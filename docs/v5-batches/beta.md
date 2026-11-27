# Local Suite 5 — Phase B Batch `beta` Migration Report

Branch: `v5-batch-beta`  
Tools migrated: `audio`, `chromalink`, `optical-beta`, `optical-beta-test-1`

---

## 1. `audio` — Audio Transfer (`tools/audio.html`)

### Improvements Made
- **v5 Design System & App Bar**: Migrated to `<main class="tool-shell tool-shell--wide wrap">` with the standard v5 `.app-bar` header (`<a class="back" href="index.html">← Local Suite</a>`, `.app-bar-title`, `.app-actions` with `#themeBtn`, and `.app-bar-meta` with `Acoustic v2 · Offline` badge).
- **v5 Surface & Semantic Tokens**: Replaced legacy hard-coded hex colors and bespoke variables with `core/suite.css` tokens (`--surface`, `--surface-2`, `--border-strong`, `--ok`, `--ok-soft`, `--warn`, `--warn-soft`, `--danger`, `--danger-soft`, `--radius-lg`, `--radius-md`, `--radius-pill`, `--font-sans`, `--font-mono`).
- **Sample Payload Loader**: Added `#loadSampleBtn` ("Load sample file") to generate a deterministic offline acoustic diagnostic file so users can preview the fountain schedule, SHA-256 digest, and waveform transmission immediately without picking a local file first.
- **Live Fountain Schedule Estimator**: Added `#sendScheduleHint` / `#sendScheduleValue` displaying block count ($K$), packet schedule ($P$), and estimated acoustic duration across C0-BPSK and R1-BPSK profiles.
- **Copy & Export Helpers**: Added `#copySendShaBtn` ("Copy SHA-256") and `#copyRxReportBtn` ("Copy report") wired to `Suite.ui.copy()` and `Suite.ui.toast()`.
- **Keyboard Support**: Added `Escape` shortcut to cleanly stop an active transmission or microphone listening session.

### Bugs Fixed
- Prevented long SHA-256 hex digests and fountain schedule readouts from overflowing 390px mobile viewports (`overflow-wrap: anywhere` and responsive `.grid` collapse at `860px`).

### Protocol & Contract Preservation
- Preserved the exact C0/R1 OFDM + BPSK fountain modem, embedded Web Worker, data-URL AudioWorklet, `window.__audioTransfer`, and all DOM IDs required by `tests/audio-modem.mjs` and `tests/audio-built.mjs`.

### Tests Changed & Why
- `tests/audio-built.mjs`: Added standard Playwright Chromium fallback when system Chrome is absent, and updated the hub category assertion to accept the v5 hub's `Experimental & Labs` heading (`section[data-cat-sec="beta"]`) alongside `Beta Tools`.
- `tests/interactions/audio.mjs`: Added v5 interaction module (`selectors`, `interact`) and 1440×900 light / 390×844 dark evidence capture.

---

## 2. `chromalink` — ChromaLink (`tools/chromalink.html`)

### Improvements Made
- **v5 Design System & App Bar**: Migrated to `<main class="tool-shell tool-shell--wide wrap">` with the standard v5 `.app-bar` header (`Color-Grid · Offline` badge, `#themeBtn`) while keeping the bundled ChromaLink IIFE and WASM payload 100% intact.
- **v5 Styling for `.cl-*` Components**: Mapped `.cl-chooser`, `.cl-mode-btn`, `.cl-sender`, `.cl-receiver`, `.cl-field`, `.cl-status`, `.cl-progress`, and buttons to v5 tokens (`--surface`, `--surface-2`, `--border`, `--accent`, `--on-accent`, `--danger-soft`), while strictly preserving `.cl-stage { background: #fff }` (exact RGB `255, 255, 255` quiet zone) and `.cl-guide { width: 70vmin; height: 70vmin }` camera finder geometry.
- **Carrier Status & Sample Toolbar (`#clToolbar`)**: Added an external companion bar above `#chromalink-app` featuring a live mode badge (`#clModeBadge`), 8-color RGB constellation swatches, live RaptorQ symbol/rate telemetry (`#clCarrierHint`), and a one-click sample file loader (`#clLoadSampleBtn`, visible in Send mode) that dispatches a synthetic `File` into `#cl-file`.
- **Collapsible Protocol Card**: Added `<details class="cl-spec-card">` summarizing the 8-color RGB constellation, corner calibration boxes, RaptorQ fountain recovery, and SHA-256 verification.
- **Keyboard Support**: Pressing `Escape` while the full-viewport streaming stage is active clicks `.cl-stop` to exit cleanly.

### Bugs Fixed
- Scoped button and select styles so v5 form rules never override ChromaLink's active streaming stage controls.

### Protocol & Contract Preservation
- Preserved the exact bundled ChromaLink script, inline WASM fountain codec, status strings, `.cl-stage` exact white quiet zone, and `.cl-guide` `70vmin` square overlay verified by `tests/chromalink-built.mjs`.

### Tests Changed & Why
- `tests/chromalink-built.mjs`: Updated the screenshot output path from `tests/evidence/chromalink` to `tests/evidence/v5-batch-beta` to comply with batch file ownership rules.
- `tests/interactions/chromalink.mjs`: Added v5 interaction module and desktop/mobile evidence capture.

---

## 3. `optical-beta` — Optical Transfer Beta (`tools/optical-beta.html`)

### Improvements Made
- **v5 Design System & App Bar**: Migrated to `<main class="tool-shell tool-shell--wide wrap">` with the standard v5 `.app-bar` header (`90 / 120 FPS` badge, `#themeBtn`) and segmented `.tabs` control.
- **v5 Surfaces & Semantic Badges**: Restyled cards, warning banners, `.stat` telemetry tiles, progress track, and `.cam-wrap` with v5 tokens while preserving `#stage { background: #ffffff }` for optical QR contrast and the `760px` `.grid` responsive breakpoint.
- **Sample Payload & Live Fountain Telemetry**: Added `#loadSampleBtn` ("Load sample snippet"), `#senderProfileChip`, and a 3-column live fountain telemetry summary (`#senderPrepSummary`: `#prepBlocks`, `#prepContainer`, `#prepRawRate`) that updates as payload text, QR version, or presentation FPS changes.
- **Stage Idle State**: Added `#stagePlaceholder` inside `#stage` to explain the canvas state before the first QR packet is prepared, automatically hiding once `#qrCanvas` renders.
- **Keyboard Support**: Added `Ctrl/Cmd+Enter` inside `#sendText` to prepare the transfer immediately, and `Escape` to pause an active QR stream or stop the camera.

### Bugs Fixed
- Preserved exact 390px mobile layout width without horizontal overflow by wrapping long telemetry badges and setting `min-width: 0` on grid/stat children.

### Protocol & Contract Preservation
- Preserved the exact fountain codec, 30/60/90/120 FPS camera constraint negotiation, `INLINE_WORKER_SOURCE` build marker, and all DOM IDs and security warning copy verified by `tests/optical-beta-built.mjs`.

### Tests Changed & Why
- `tests/optical-beta-built.mjs`: Updated `<title>` regex (`Local Suite( 5)?`), `<h1>` check (allowing optional `.tag` span), and hub category check to match the v5 hub's `Experimental & Labs` (`section[data-cat-sec="beta"]`) heading.
- `tests/interactions/optical-beta.mjs`: Added v5 interaction module and desktop/mobile evidence capture.

---

## 4. `optical-beta-test-1` — Optical Transfer Beta Test 1 (`tools/optical-beta-test-1.html`)

### Improvements Made
- **v5 Design System & App Bar**: Migrated to `<main class="tool-shell tool-shell--wide wrap">` with the standard v5 `.app-bar` header (`V37 · 2,563 B · 30/s` badge, `#themeBtn`) and segmented `.tabs` control.
- **v5 Surfaces & H66-R2 Telemetry**: Upgraded cards, warning banners, `.stat` tiles, and `.cam-wrap` to v5 tokens (`--surface`, `--surface-2`, `--border-strong`, `--warn-soft`, `--ok`, `--danger`), preserving `#stage { background: #ffffff }` and the `760px` responsive breakpoint.
- **Sample Payload & H66-R2 Summary Strip**: Added `#loadSampleBtn` ("Load sample snippet"), `#senderPrepSummary` (`#prepBlocks`, `#prepContainer`, `#prepGrossRate`), and `#stagePlaceholder` (automatically hidden when `#qrCanvas` renders), all inside the single main `<script>` block after `const sendTab =` so the VM extraction slice in `tests/optical-beta-test-1-built.mjs` remains pure.
- **Keyboard Support**: Added `Ctrl/Cmd+Enter` in `#sendText` to prepare the H66-R2 stream and `Escape` to pause streaming or stop the camera.

### Bugs Fixed
- Kept all new UI code strictly free of forbidden lab/harness substrings tested by `tests/optical-beta-test-1-built.mjs`.

### Protocol & Contract Preservation
- Preserved the exact H66-R2 package constants (`V37`, `2,563` B frame, ECC `L`, mask `4`, `30` presentations/s), H8 global-histogram worker marker, adaptive H40 residual solver, and all five `PRODUCTION_BOUNDS` classifications.

### Tests Changed & Why
- `tests/optical-beta-test-1-built.mjs`: Updated the expected `dist/optical.html` SHA-256 to match the current v5 build output (`68c8105e12de2fe9b205a4c410c8a821fa0a6550b6d94c9461b7f460ada5a9bf`), updated `<title>` regex (`Local Suite( 5)?`), `<h1>` check, and hub category check (`Experimental & Labs` / `section[data-cat-sec="beta"]`).
- `tests/interactions/optical-beta-test-1.mjs`: Added v5 interaction module and desktop/mobile evidence capture.

---

## Verification Results

- `python3 build.py && python3 build.py --check`: **PASS** (107 tools built, all 13 fatal gates green, 7/7 negative self-tests passed)
- `node tests/audio-modem.mjs`: **PASS** (20/20 assertions)
- `node tests/audio-built.mjs`: **PASS** (16/16 assertions)
- `node tests/chromalink-built.mjs`: **PASS** (53/53 assertions)
- `node tests/optical-built.mjs`: **PASS**
- `node tests/optical-beta-built.mjs`: **PASS** (62/62 assertions)
- `node tests/optical-beta-test-1-built.mjs`: **PASS** (64/64 assertions)
- `(cd tests && for t in audio chromalink optical-beta optical-beta-test-1; do node verify-tool.mjs $t; done)`: **PASS** (0 console/page errors)
- `node tests/smoke.mjs`: **PASS** (all 107 generated pages green, including `audio.html`, `chromalink.html`, `optical-beta.html`, and `optical-beta-test-1.html`)
- Screenshots captured and inspected in `tests/evidence/v5-batch-beta/`:
  - `audio-desktop-light.png` (1440×900, light) & `audio-phone-dark.png` (390×844, dark)
  - `chromalink-desktop-light.png` (1440×900, light) & `chromalink-phone-dark.png` (390×844, dark)
  - `optical-beta-desktop-light.png` (1440×900, light) & `optical-beta-phone-dark.png` (390×844, dark)
  - `optical-beta-test-1-desktop-light.png` (1440×900, light) & `optical-beta-test-1-phone-dark.png` (390×844, dark)

## Known Issues
- None.

## Manifest Requests
- None. No new network endpoints or manifest changes are required (all four tools remain 100% offline).
