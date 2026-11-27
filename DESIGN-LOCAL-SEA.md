# Local Sea — Design System Specification (`DESIGN-LOCAL-SEA.md`)

**Version:** 1.0.0  
**Scope:** Shared Seapunk × 90's Maximalist Retrofuturist foundation (`core/suite.css`, `core/suite.js`), Bento OS Hub (`tools/index.html`), Settings Console (`tools/settings.html`), and all 106 self-contained single-file HTML tools (`tools/*.html`).

Local Sea fuses the **Local Suite 5** single-file engineering contract (zero runtime dependencies, `file://` double-click parity, build-generated per-file SHA-256 CSP, full `suite.*` `localStorage` compatibility, 106 tools across 14 categories) with the **GoWave99** *Seapunk × 90's Maximalist Retrofuturism* aesthetic.

---

## 1. Visual Direction & Modes

1. **Abyssal Seapunk 99 (Default Dark — `:root` & `:root[data-theme="dark"]`):**
   - Deep ocean abyss canvas (`#021820`) animated by overlapping pure-CSS underwater caustic pools (`#00bbf9`, `#00f5d4`, `#ff2a85`), anchored by a perspective neon turquoise wireframe floor and subtle CRT scanlines.
   - Crisp 90's OS windows (`border: 2px–3px outset #1d6f82`, hard drop shadow `4px 4px 0 #010c11`, translucent abyssal glass `rgba(5, 29, 40, 0.94)`), high-contrast neon turquoise (`#00f5d4`), dolphin blue (`#00bbf9`), vapor pink (`#ff2a85`), acid lime (`#b5ff00`), and amber (`#ffbe0b`) highlights.
   - Classic 90's gradient window titlebars with dark high-contrast title plates and hardware LED freshness indicators (`LIVE`, `CACHED`, `OFFLINE`).
2. **Sunlit Reef 99 (Light Mode — `:root[data-theme="light"]`, toggled via `#themeBtn`):**
   - Bright shallow-lagoon aqua-pearl canvas (`#dff7f4`) with soft daylight caustics and teal perspective grid floor, seafoam-ivory beveled 90's windows (`rgba(244, 255, 254, 0.96)`), deep abyssal ink (`#03232c`), and WCAG AA-verified reef teal (`#007672`) and coastal magenta (`#c4105c`) accents.
3. **Follow System (`:root[data-theme="system"]`, selectable in Settings):**
   - Automatically displays Sunlit Reef 99 when OS prefers light and Abyssal Seapunk 99 when OS prefers dark. Default unset `suite.theme` always boots into Abyssal Seapunk 99.
4. **Calm / Emergency High-Contrast Mode (`:root[data-calm="on"]` / `body.calm-mode`, toggled via `#calmBtn` `⚡` and persisted in `suite.calm`):**
   - Freezes all animations and transitions, removes underwater caustics, perspective wireframe floor, and CRT scanlines, pauses marquee tickers into wrapped static bars, and flattens bevels/gradients into high-contrast matte panels (`#0b1115`/`#131d24` dark or `#f6f8fa`/`#ffffff` light).
   - `@media (prefers-reduced-motion: reduce)` automatically disables all non-essential motion, caustic drift, grid scrolling, and ticker scrolling.

---

## 2. Token Reference (`core/suite.css`)

| Token | Abyssal Seapunk (Default Dark) | Sunlit Reef 99 (Light) | Calm Mode Dark | Calm Mode Light |
| :--- | :--- | :--- | :--- | :--- |
| `--bg` / `--bg-canvas` | `#021820` | `#dff7f4` | `#0b1115` | `#f6f8fa` |
| `--card` / `--surface` | `rgba(5, 29, 40, 0.94)` | `rgba(244, 255, 254, 0.96)` | `#131d24` | `#ffffff` |
| `--surface-2` / `--chip` | `#082735` | `#ccf0ec` | `#192630` | `#eef3f6` |
| `--surface-3` / `--bg-inset` | `#0b3344` | `#b6e5df` | `#22323e` | `#e1e9ee` |
| `--code-bg` | `#011017` | `#d2f2ee` | `#0e171d` | `#e9f0f4` |
| `--ink` / `--text-primary` | `#ebffff` | `#03232c` | `#ffffff` | `#0b1115` |
| `--ink-2` / `--text-secondary` | `#c6f4f9` | `#0b3d4a` | `#e2ecf2` | `#243440` |
| `--muted` / `--text-muted` | `#9ad8e6` | `#215864` | `#a9bfce` | `#465a68` |
| `--line` / `--bevel-mid` | `#1d6f82` | `#2b8a99` | `#355061` | `#9fb2bf` |
| `--border-strong` / `--bevel-light` | `#7ef9e8` | `#ffffff` | `#53768c` | `#6c8393` |
| `--accent` / `--grid-cyan` | `#00f5d4` | `#007672` | `#58c4ff` | `#0b5cad` |
| `--accent-hover` | `#5cffea` | `#005a57` | `#8cd8ff` | `#084685` |
| `--on-accent` | `#011017` | `#f4fffe` | `#0b1115` | `#ffffff` |
| `--ok` / `--acid-lime` | `#b5ff00` | `#1b6b2d` | `#56d364` | `#1a692b` |
| `--warn` / `--warn-amber` | `#ffbe0b` | `#8a5000` | `#e3b341` | `#874d00` |
| `--danger` / `--alert` | `#ff6b8b` (text AA) / `#ff2a85` (glow) | `#c4105c` | `#ff7b8a` | `#b81d38` |
| `--info` / `--dolphin-blue` | `#00bbf9` | `#005f99` | `#79c0ff` | `#0a5a9e` |
| `--shadow` | `4px 4px 0px #010c11` | `4px 4px 0px rgba(3, 35, 44, 0.22)` | `none` | `none` |

---

## 3. Shared Runtime Injections (`core/suite.js`)

`Suite.theme.init()` automatically handles four shared responsibilities so all 107 HTML pages stay lean and consistent:

1. **Atmospheric Backdrop Layers:** Idempotently injects `.caustic-bg`, `.wireframe-floor`, and `.scanlines` (`aria-hidden="true"`, hidden in Calm Mode and `@media print`).
2. **Inline SVG Sprite Sheet (`#suiteSeaSprites`):** Injects `#ico-dolphin`, `#ico-globe`, `#ico-palm`, `#ico-yinyang`, `#ico-radar`, `#ico-hazard`, `#ico-wave`, `#ico-money`, `#ico-news`, `#ico-share`, `#ico-calm`.
3. **Theme + Calm Controls:** Syncs `suite.theme` (`#themeBtn`), injects and syncs `suite.calm` (`#calmBtn` `⚡` inside `.app-bar-actions` / `.hub-actions`), and emits `suite:themechange` and `suite:calmchange` custom events on `window` so canvas/SVG charts repaint live.
4. **Hardware LED Freshness Badges:** `Suite.ui.freshness()` renders monospace status badges (`LIVE`, `CACHED`, `OFFLINE`, `ERR`) styled after GoWave99's telemetry LEDs.

---

## 4. Safety Zones & Accessibility Rules

- **WCAG AA Contrast:** Every text/surface pairing across Abyssal Seapunk, Sunlit Reef 99, and Calm Mode meets `>= 4.5:1` for normal text and `>= 3:1` for large text and controls.
- **QR & Optical Scanners:** `#stage` and `#sendQr` in `qr.html`, `optical.html`, `optical-beta.html`, and `optical-beta-test-1.html` stay strictly pure `#000000` modules on `#ffffff` quiet zones.
- **Print Tools:** `paper.html` and `printables.html` strip atmospheric layers and render crisp ink-friendly black-on-white under `@media print`.
- **Color & Image Accuracy:** Color pickers and image preview canvases in `color.html` and `image.html` keep neutral un-tinted stages.
- **Zero Overflow:** Every page maintains `document.documentElement.scrollWidth <= document.documentElement.clientWidth` down to `375px–390px` viewports.
