# Local Suite 5 — Phase B Batch Report: `util`

- **Branch**: `v5-batch-util`
- **Worktree**: `/home/intelligence-zero/work/ls5-wt/util`
- **Batch Scope (9 tools)**: `qr`, `text`, `dataviewer`, `network`, `password`, `hash`, `dns`, `wayback`, `optical`

---

## Per-Tool Summary

### 1. `qr` (`tools/qr.html`) — QR Code Maker
- **Design & Layout Migration**:
  - Upgraded outer shell to `<div class="tool-shell wrap">` and `<header class="app-bar topbar">` with `.app-bar-top` (`← Suite` back link, `.app-bar-title > h1`, `.app-bar-actions > #themeBtn.theme-btn.icon-btn`) and `.app-bar-meta` (`p.tag` + `100% offline` badge).
  - Updated `<title>` to `QR Code Maker · Local Suite 5`.
  - Applied v5 surface hierarchy (`--surface-raised`, `--surface-inset`), border tokens (`--border-subtle`, `--border-default`), radius/shadow tokens, and `tabular-nums` on version/capacity counters.
- **UX & Functional Improvements**:
  - Added `aria-pressed` and Left/Right arrow keyboard navigation to the preset mode tabs (`#presetTabs`) and `aria-pressed` to `#fEnc` (WiFi security) and `#ecPick` (Reed-Solomon error correction) segmented controls.
  - Added a live UTF-8 byte / version-10 capacity indicator (`#capHint`, e.g. `20 / 213 B`) that updates dynamically with payload length and selected EC level (`L/M/Q/H`).
  - Added an encoded payload preview box (`#payloadPreview`) and one-click `Copy payload` button (`#copyPayload`) with `Suite.ui.toast` feedback so users can inspect and copy the exact `WIFI:...`, `tel:...`, or `mailto:...` string encoded in the QR matrix.
  - Added a password show/hide toggle (`#togglePass`) for the WiFi password input (`#fPass`).
  - Added an `Add ×4` batch button (`#addSheet4`) alongside `Add to sheet` (`#addSheet`) to quickly populate printable label sheets.
- **Bugs Fixed**:
  - Fixed missing `aria-pressed` state on `.presets`, `#fEnc`, and `#ecPick` buttons.
- **Tests Changed**: None (`tests/interactions/qr.mjs` passed unchanged).

---

### 2. `text` (`tools/text.html`) — Text Toolbox
- **Design & Layout Migration**:
  - Upgraded to `<div class="tool-shell wrap">` and `<header class="app-bar topbar top">` with `.app-bar-top`, `.app-bar-meta`, and `100% offline` badge (`<title>Text Toolbox · Local Suite 5</title>`).
  - Styled `.tabs` as a v5 inset segmented bar (`--surface-inset` track, `--surface-raised` active tab) and `.stats` as a clean tabular-nums readout strip.
- **UX & Functional Improvements**:
  - Added `aria-pressed` and Left/Right arrow keyboard navigation to `.tab` buttons.
  - Added 4 practical transforms in **Counts & Transform**: `url-slug` (`data-op="slug"`), `Sort by length` (`data-op="sortLen"`), `Number lines` (`data-op="numLines"`), and `Strip line numbers` (`data-op="unnumLines"`).
  - Added an inline **Find & Replace** bar (`#findIn`, `#replaceIn`, `#regexToggle`, `#runReplace`) with literal or regex replacement, full Undo history integration, and live replacement count feedback in `#opHint`.
  - Added 4 Unicode-safe codecs in **Encode & Hash**: `HTML entities encode` (`htmlEnc`), `HTML entities decode` (`htmlDec`), `Hex encode` (`hexEnc`), and `Hex decode` (`hexDec`), plus a `Clear` button (`#clearEnc`).
  - Added `Swap A ↔ B` (`#swapDiff`), `Copy diff` (`#copyDiff`), and `Clear` (`#clearDiff`) actions in **Diff**.
- **Bugs Fixed**:
  - Added missing `type="button"` and `aria-pressed` attributes across tab and action buttons.
- **Tests Changed**: None (`tests/interactions/text.mjs` passed unchanged).

---

### 3. `dataviewer` (`tools/dataviewer.html`) — Data Viewer
- **Design & Layout Migration**:
  - Upgraded to `<div class="tool-shell wrap">` and `<header class="app-bar topbar">` with `.app-bar-top`, `.app-bar-meta`, and `100% offline` badge (`<title>Data Viewer · Local Suite 5</title>`).
  - Replaced inline `style=` attributes on `#expandAll` and `#collapseAll` with v5 `.tool-btn` classes and styled `.filebar`, `.tbl-scroll`, and `.tree` with v5 surface/border tokens.
- **UX & Functional Improvements**:
  - Added a collapsible **Paste JSON / CSV** drawer (`#pasteToggle`, `#pasteDrawer`, `#pasteText`, `#loadPasteBtn`) inside the drop zone so users can paste clipboard JSON or CSV/TSV directly without saving a temporary file first.
  - Added `Copy TSV` (`#copyTsv`), `Export CSV` (`#exportCsv`), and `Export JSON` (`#exportJson`) actions in `#tableView .tools` that export or copy the currently filtered and sorted table rows.
  - Added `Copy JSON` (`#copyJson`) in `#treeView .tools` to copy formatted JSON to the clipboard with `Suite.ui.toast` feedback.
- **Bugs Fixed**:
  - Replaced invisible literal UTF-8 BOM character inside `handleText` regex with explicit `\uFEFF` escape for source clarity.
- **Tests Changed**: None (`tests/interactions/dataviewer.mjs` passed unchanged).

---

### 4. `network` (`tools/network.html`) — What's My Network
- **Design & Layout Migration**:
  - Upgraded to `<div class="tool-shell wrap">` and `<header class="app-bar topbar">` with `.app-bar-top`, `.app-bar-meta`, and `Cached 1h` badge (`<title>What's My Network · Local Suite 5</title>`).
  - Placed action pills in `.app-bar-meta` so the mobile `390×844` header title `What's My Network` never truncates.
- **UX & Functional Improvements**:
  - Added `↻ Ping now` (`#refreshBtn`) and `⏸ Pause` / `▶ Resume` (`#pauseBtn` with `aria-pressed`) controls so users can manually trigger an immediate probe round or pause background pinging.
  - Added a live sample counter (`#sampleCount`) in the Latency card header.
  - Added a privacy-safe `Copy summary` button (`#copySummary`) in the Verdict card that copies the verdict, connection status, ISP/country, and per-anchor median/jitter while intentionally omitting the user's raw IP address.
- **Bugs Fixed**:
  - Prevented `<h1>` truncation on 390px viewports by placing the ping/pause controls in `.app-bar-meta`.
- **Tests Changed**: None (`tests/interactions/network.mjs` passed unchanged).

---

### 5. `password` (`tools/password.html`) — Password & Passphrase Generator
- **Design & Layout Migration**:
  - Upgraded to `<div class="tool-shell wrap">` and `<header class="app-bar topbar top">` with `.app-bar-top`, `.app-bar-meta`, and `100% offline` badge (`<title>Password & Passphrase Generator · Local Suite 5</title>`).
  - Styled the password output well, strength meter, mode tabs, and character-set pills using v5 tokens and `tabular-nums`.
- **UX & Functional Improvements**:
  - Added Left/Right arrow keyboard navigation to the mode tabs (`#tabChar`, `#tabPhrase`).
  - Added one-click length preset chips (`12`, `16`, `20`, `32`, `64`) in `#charPanel` and word-count preset chips (`4w`, `6w`, `8w`) in `#phrasePanel`.
  - Added an on-demand `Generate ×5` batch generator (`#batchBtn`, `#batchCard`, `#batchList`) that generates 5 click-to-copy candidates only when clicked (preserving the exact deterministic RNG draw sequence of `genChar()`, `genPhrase()`, and `update()`).
- **Bugs Fixed**: None.
- **Tests Changed**: None (`tests/interactions/password.mjs` passed unchanged).

---

### 6. `hash` (`tools/hash.html`) — File Integrity & Hash Desk
- **Design & Layout Migration**:
  - Upgraded to `<div class="tool-shell wrap">` and `<header class="app-bar topbar">` with `.app-bar-top`, `.app-bar-meta`, and `100% offline` badge (`<title>File Integrity & Hash Desk · Local Suite 5</title>`).
  - Styled file digest cards (`.fcard`), algorithm rows (`.drow`), and verification banners (`.vout`) with v5 surface/border tokens.
- **UX & Functional Improvements**:
  - Added Left/Right arrow keyboard navigation to the `Files` / `Text` tabs.
  - Added `Copy sha256sum` (`#copySumsBtn`) and `Download SHA256SUMS` (`#exportSumsBtn`) buttons in `.listbar` to copy or export standard `<sha256>  <filename>` checksum lines for all hashed files.
  - Added a `verify` button (`.b.use-verify`) on every digest row so users can populate `#verifyIn` with any computed digest in one click to verify two dropped files against each other.
- **Bugs Fixed**: None.
- **Tests Changed**: None (`tests/interactions/hash.mjs` passed unchanged).

---

### 7. `dns` (`tools/dns.html`) — DNS Lookup
- **Design & Layout Migration**:
  - Upgraded to `<div class="tool-shell wrap">` and `<header class="app-bar topbar">` with `.app-bar-top`, `.app-bar-meta`, and `Cached 10m` badge (`<title>DNS Lookup · Local Suite 5</title>`).
  - Styled resolver comparison columns (`#colG`, `#colC`), agreement callout (`#callout`), and history chips with v5 tokens.
- **UX & Functional Improvements**:
  - Added a `Clear history` button (`#clearHist`) in `#histWrap` to clear `suite.dns.history` on demand.
  - Added click-to-copy on `.ans-data` rows (with `Suite.ui.toast` feedback) without altering `.ans-data` child nodes or `textContent`.
  - Added a `Copy answers` button (`#copyDnsBtn`) next to `#qTitle` to copy a formatted dig-style text summary of both resolvers' answers.
- **Bugs Fixed**: None.
- **Tests Changed**: None (`tests/interactions/dns.mjs` passed unchanged).

---

### 8. `wayback` (`tools/wayback.html`) — Wayback Machine Lookup
- **Design & Layout Migration**:
  - Upgraded to `<div class="tool-shell wrap">` and `<header class="app-bar topbar">` with `.app-bar-top`, `.app-bar-meta`, and `Cached 24h` badge (`<title>Wayback Machine Lookup · Local Suite 5</title>`).
  - Styled `.lookup` form, `.rescard` verdict cards, and history chips with v5 tokens.
- **UX & Functional Improvements**:
  - Added quick date preset pills (`1 yr ago`, `5 yrs ago`, `10 yrs ago`, `20 yrs ago`, `Latest`) below the form inputs so users can jump to historical target dates with one click.
  - Added a `Copy archive URL` button (`button.copy-snap`) alongside the primary `Open this capture on web.archive.org ↗` link (`a.ext`) with `Suite.ui.toast` feedback.
- **Bugs Fixed**: None.
- **Tests Changed**: None (`tests/interactions/wayback.mjs` passed unchanged).

---

### 9. `optical` (`tools/optical.html`) — Optical Transfer
- **Design & Layout Migration**:
  - Upgraded to `<div class="tool-shell wrap">` and `<header class="app-bar topbar">` with `.app-bar-top`, `.app-bar-meta`, and `100% offline` badge (`<title>Optical Transfer · Local Suite 5</title>`).
  - Styled `.privacy` note, `.tabs` segmented control, `.card` panels, `.mode` radio pills, `.status` banners, and `.metric` tiles with v5 surface, border, and typography tokens while keeping all protocol/codec/worker/UI JS and responsive breakpoint geometry (`max-width: 760px`) 100% intact.
- **UX & Functional Improvements**:
  - Visual hierarchy and v5 token alignment across Send and Receive panels without touching protocol framing, LT fountain math, or worker interfaces.
- **Bugs Fixed**: None.
- **Tests Changed**: None (`tests/optical-built.mjs` passed all 50 assertions unchanged).

---

## Verification & Evidence Results

- **`python3 build.py && python3 build.py --check`**: PASS (all 13 fatal gates + negative tests green).
- **Per-tool interaction verifiers (`tests/verify-tool.mjs`)**:
  - `node verify-tool.mjs qr`: PASS (`console/page errors: 0`, `unhandled rejections: 0`, `horizontal overflow: false`)
  - `node verify-tool.mjs text`: PASS (`console/page errors: 0`, `unhandled rejections: 0`, `horizontal overflow: false`)
  - `node verify-tool.mjs dataviewer`: PASS (`console/page errors: 0`, `unhandled rejections: 0`, `horizontal overflow: false`)
  - `node verify-tool.mjs network`: PASS (`console/page errors: 0`, `unhandled rejections: 0`, `horizontal overflow: false`)
  - `node verify-tool.mjs password`: PASS (`console/page errors: 0`, `unhandled rejections: 0`, `horizontal overflow: false`)
  - `node verify-tool.mjs hash`: PASS (`console/page errors: 0`, `unhandled rejections: 0`, `horizontal overflow: false`)
  - `node verify-tool.mjs dns`: PASS (`console/page errors: 0`, `unhandled rejections: 0`, `horizontal overflow: false`)
  - `node verify-tool.mjs wayback`: PASS (`console/page errors: 0`, `unhandled rejections: 0`, `horizontal overflow: false`)
- **Focused Beta & Smoke Suites**:
  - `node tests/optical-built.mjs`: PASS (all 50 assertions green)
  - `node tests/smoke.mjs`: PASS across all 9 tools in this batch
- **Visual Inspection (`tests/evidence/v5-batch-util/`)**:
  - Captured and visually inspected all 18 screenshots (`<id>-phone-dark.png` at `390×844` and `<id>-desktop-light.png` at `1440×900` for all 9 tools). Zero horizontal overflow (`scrollWidth === innerWidth` on all 18 captures), zero console/page errors, clean v5 app-bar and card alignment.

## Known Issues / Manifest Requests

- **Manifest requests**: None — all 9 tools operate within their existing `build.py` `MANIFEST` declarations (`storageKeys`, `cacheKeyPrefix`, `endpoints`).
- **Out-of-scope note**: `tests/optical-beta-built.mjs` and `tests/optical-beta-test-1-built.mjs` (which belong to the `beta` batch, not `util`) have a single assertion checking that `dist/index.html` renders a `"Beta Tools"` heading on the hub (`FAIL generated hub renders Optical Transfer Beta inside Beta Tools`). All `optical` (`tools/optical.html`) assertions in `tests/optical-built.mjs` pass 100%.
