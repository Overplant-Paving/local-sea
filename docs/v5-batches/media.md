# Local Suite 5 — Batch Report: `media`

**Branch:** `v5-batch-media`  
**Tools migrated & improved (6):** `color`, `sound`, `paper`, `art`, `image`, `metronome`

---

## 1. Per-Tool Summary of Visual, UX & Functional Improvements

### 1. `color` — Color Studio (`tools/color.html`)
- **v5 Chrome & Layout:** Migrated to `.tool-shell` + `.app-bar` with back pill, title, favorite/theme icon buttons, tagline, and `100% offline` badge. Restyled tabs, cards, swatches, and WCAG badges with v5 surface, border, and semantic status tokens (`--ok`, `--danger`, `--accent`).
- **Direct Hex Input & Quick Actions in Picker:** Added `#hexInput` next to the color swatch for typing or pasting `#rrggbb` / `#rgb` codes directly, a `Random color` button (`#randomColorBtn`), and `Use as Contrast text` (`#sendFgBtn`) / `Use as Contrast background` (`#sendBgBtn`) buttons to send the active picker color straight to the WCAG contrast checker.
- **Split-Complementary Harmony & CSS Export:** Added a 3-swatch `Split-Complementary` harmony row (`H`, `H+150°`, `H+210°`) alongside Complementary, Analogous, Triadic, and Shades, plus `Copy CSS` buttons on generated, photo-extracted, and saved palettes (`--palette-1: #...;`).
- **Contrast Checker Enhancements:** Added a `⇄ Swap foreground & background` button (`#swapContrastBtn`), a relative luminance readout (`#lumReadout`), and a `Fix to AA (4.5:1)` button (`#suggestAaBtn`) that binary-searches foreground lightness in HSL until WCAG AA (`≥ 4.5:1`) is met.
- **Keyboard Accessibility:** Added `ArrowLeft` / `ArrowRight` / `Home` / `End` keyboard navigation across the `[role="tablist"]` tabs.

### 2. `sound` — Sound Machine (`tools/sound.html`)
- **v5 Chrome & Layout:** Migrated to `.tool-shell` + `.app-bar` with v5 card elevations, tabular-numeric volume readouts, and tactile channel cards.
- **Master Volume Readout & Active Mix Status Badge:** Added live master volume percentage (`#masterVolOut`), per-channel volume readouts (`.vol-val`), and a live status badge (`#mixBadge`) that warns (`Playing — enable a sound below`) if playback is started with zero channels enabled.
- **One-Click Ambient Mix Presets:** Added `#presetBar` with four curated soundscapes (`Deep Focus`, `Coastal Sleep`, `Rainy Study`, `Cabin Air`) plus a `Silence mix` (`#clearMixBtn`) reset button.
- **Keyboard & A11y Polish:** Added `Space` key play/pause shortcut (when focus is not inside an interactive control) and `aria-pressed` state synchronization on sleep timer buttons.

### 3. `paper` — Paper Generator (`tools/paper.html`)
- **v5 Chrome & Split Workbench Layout:** Migrated to `.tool-shell.tool-shell--wide` + `.app-bar` with a sticky 320px control sidebar and a sunken preview stage framing the physical-scale paper sheet.
- **Live Sheet & Grid Summary Bar:** Added `#sheetBadge` in the header and `#sheetSummary` above the preview displaying physical sheet dimensions, printable area after margins, and computed grid cell/line/staff counts (`39 × 51 grid (5 mm)`).
- **Copy SVG Markup & Reset Defaults:** Added `Copy SVG markup` (`#copySvgBtn`) with `Suite.ui.toast` confirmation and a `Reset` button (`#resetBtn`) that restores default settings for the currently selected paper type.
- **Hardened `@media print` & A11y:** Added `aria-pressed` states on orientation and ink swatch buttons, and updated `@media print` rules so `.tool-shell`, `.app-bar`, and `.preview-bar` strip cleanly for true-scale physical printing.

### 4. `art` — Museum Postcard (`tools/art.html`)
- **v5 Chrome & Editorial Postcard Frame:** Migrated to `.tool-shell` + `.app-bar` with a museum-grade sunken exhibition frame, refined typography hierarchy, and v5 favorite cards.
- **Honest Freshness Badge (`#freshnessSlot`):** Integrated `Suite.ui.freshness` in the header to report `Met offline set · 64 works` on the offline Met collection and live/cached/stale status (`Offline — cached from <time>`) on the Art Institute of Chicago tab.
- **Citation Copy, Canonical Museum Link & Quick Topic Pills:** Added `Copy details` (`#copyWorkBtn`) with toast feedback, a canonical `Museum page ↗` external link for both Met and AIC works, and quick search topic pills (`Impressionism`, `Ukiyo-e`, `Landscapes`, `Watercolor`, `Rembrandt`, `Today's pool`) on the Art Institute tab.

### 5. `image` — Image Toolbox (`tools/image.html`)
- **v5 Chrome & Layout:** Migrated to `.tool-shell` + `.app-bar` with v5 dropzone, semantic error callout (`#errCard`), and structured workspace cards while preserving intrinsic `#preview` canvas sizing and zero extra `localStorage` keys.
- **Quick Resize & Fit-to-Edge Presets (`#presetRow`):** Added one-click scale (`25%`, `50%`, `75%`, `100% (Original)`) and bounding-box (`Fit 1920px`, `Fit 1280px`, `Fit 800px`) preset pills.
- **Aspect Ratio Chip, Replace Button & Copy Data URL:** Added an `Aspect` ratio fact chip (`#factAspect`), a `Choose another…` button (`#replaceBtn`) in the Original card header, and a `Copy Data URL` button (`#copyDataUrlBtn`) with toast confirmation alongside `Download image`.

### 6. `metronome` — Metronome & Practice Tones (`tools/metronome.html`)
- **v5 Chrome & Layout:** Migrated to `.tool-shell` + `.app-bar` with sunken beat-indicator track, distinct primary/secondary beat accent dots, and a highlighted `A` concert-pitch reference card in the practice tone grid.
- **Classical Italian Tempo Marking (`#tempoMark`) & BPM Nudge/Preset Bar (`#nudgeRow`):** Added a live Italian tempo marking pill (`Grave` through `Prestissimo`), quick `−5` / `−1` / `+1` / `+5` BPM nudge buttons, and `60` / `80` / `100` / `120` / `144` / `180` BPM presets.
- **Odd Meters & Volume Readout:** Added `5/4` (`[2, 0, 0, 1, 0]`) and `7/8` (`[2, 0, 1, 0, 1, 0, 0]`) time signatures alongside `2/4`, `3/4`, `4/4`, and `6/8`, plus a live percentage readout (`#volVal`) on the volume slider.

---

## 2. Bugs Fixed

1. **`color` (`tools/color.html`):** Fixed 3-digit shorthand hex input (`#fff`, `#abc`) in the Contrast tab's `#fgHex` / `#bgHex` fields failing to normalize to 6-digit `#rrggbb` before assigning to `<input type="color">`, which previously caused a console warning and desynchronized the native color well.
2. **`art` (`tools/art.html`):** Fixed initial boot tab state mismatch where `#tabAic` had `.on` and `aria-pressed="true"` in static HTML even though the tool booted with `source = "met"` (The Met offline set). Both static HTML and boot initialization now call `paintTabs()` so `.on` and `aria-pressed` accurately match `source = "met"`.
3. **`art` (`tests/interactions/art.mjs`):** Hardened steps 3 & 4 (Art Institute weekly pool and search verification) with route-fulfilled AIC fixtures so transient upstream `HTTP 503` responses from `api.artic.edu`'s origin load balancer do not cause false timeouts or console error failures during local verification.

---

## 3. Verification Results

- **`python3 build.py && python3 build.py --check`:** Passed all 13 fatal gates (`release-tool-count`, `source-text-integrity`, `manifest-files-sync`, `markers`, `dist-staleness`, `no-inline-handlers`, `csp`, `escaping-heuristic`, `catalog-crosscheck`, `settings-signup-sync`, `key-hygiene`, `no-example-urls`, `pwa-sync`) + negative tests.
- **`verify-tool.mjs` (`color`, `sound`, `paper`, `art`, `image`, `metronome`):** All 6 tools passed with zero console errors, zero page errors, and full interaction & storage parity.
- **`node tests/color-photo.mjs`:** Passed (`file://` and `hosted` modes, zero CSP violations, 6 swatches extracted).
- **`node tests/smoke.mjs`:** Passed (`smoke: 108/108 green`).
- **Responsive Overflow Check:** Verified `document.documentElement.scrollWidth <= document.documentElement.clientWidth` at both `390×844` (dark) and `1440×900` (light) across all 6 built `dist/<id>.html` pages.

---

## 4. Screenshot Evidence Files (`tests/evidence/v5-batch-media/`)

- `tests/evidence/v5-batch-media/color-mobile-dark.png` (`390×844`, dark)
- `tests/evidence/v5-batch-media/color-desktop-light.png` (`1440×900`, light)
- `tests/evidence/v5-batch-media/sound-mobile-dark.png` (`390×844`, dark)
- `tests/evidence/v5-batch-media/sound-desktop-light.png` (`1440×900`, light)
- `tests/evidence/v5-batch-media/paper-mobile-dark.png` (`390×844`, dark)
- `tests/evidence/v5-batch-media/paper-desktop-light.png` (`1440×900`, light)
- `tests/evidence/v5-batch-media/art-mobile-dark.png` (`390×844`, dark)
- `tests/evidence/v5-batch-media/art-desktop-light.png` (`1440×900`, light)
- `tests/evidence/v5-batch-media/image-mobile-dark.png` (`390×844`, dark)
- `tests/evidence/v5-batch-media/image-desktop-light.png` (`1440×900`, light)
- `tests/evidence/v5-batch-media/metronome-mobile-dark.png` (`390×844`, dark)
- `tests/evidence/v5-batch-media/metronome-desktop-light.png` (`1440×900`, light)
