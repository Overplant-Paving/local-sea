# Local Suite 5 — Design System Specification (`DESIGN-V5.md`)

**Version:** 5.0.0  
**Scope:** Shared visual foundation (`core/suite.css`, `core/suite.js`), hub (`tools/index.html`), and all 106 single-file tools (`tools/*.html`).

Local Suite 5 unifies the suite's 106 local-first tools around a cohesive, calm, modern, and highly legible design system while preserving every v4 invariant: single-file `dist/*.html` outputs that work from `file://`, zero external runtime dependencies or web fonts, generated per-file CSP, and full backward compatibility with all `suite.*` `localStorage` keys.

---

## 1. Visual Direction

- **Calm & Instrument-Grade:** Surfaces feel like well-crafted paper instruments in light mode and low-glare cockpit panels in dark mode. No visual clutter, gratuitous gradients, or noisy animations.
- **Pleasant Warmth & High Legibility:**
  - **Light palette:** Warm stone/alabaster canvas (`#f5f3ee`), crisp ivory cards (`#fffdf9`), subtle warm-stone secondary surfaces (`#efece4`), deep charcoal ink (`#1e2329`), and WCAG AA-verified slate muted text (`#586069`).
  - **Dark palette:** Deep obsidian-slate canvas (`#121519`), elevated slate cards (`#1a1e24`), subtle inset surfaces (`#232830`), soft parchment ink (`#eae8e3`), and balanced cool-gray muted text (`#9ba3ae`).
  - **Primary Accent:** Calm verdigris-teal (`#286661` in light, `#6fd0c8` in dark) with soft tint fills (`--accent-soft`) and high-contrast foreground ink (`--on-accent`).
- **Typographic Hierarchy:** System UI sans-serif for prose and controls paired with system monospace and `tabular-nums` for instruments, timestamps, coordinates, and calculated figures.
- **Explicit Honesty:** Network freshness, cached/offline fallbacks, API key requirements, and shared location state are always surfaced with consistent badges and state cards.

---

## 2. Design Tokens (`core/suite.css`)

All tokens are defined as CSS custom properties on `:root` using the 3-layer theming contract:
1. `:root` (default light, `color-scheme: light dark`)
2. `@media (prefers-color-scheme: dark)` (system dark)
3. `:root[data-theme="light"]` and `:root[data-theme="dark"]` (explicit user override via `suite.theme`)

### 2.1 Color Tokens

| Token | Light Value | Dark Value | Purpose & Contrast Guarantee |
|---|---|---|---|
| `--bg` | `#f5f3ee` | `#121519` | Page canvas background |
| `--surface` / `--card` | `#fffdf9` | `#1a1e24` | Primary card, panel, and modal surface |
| `--surface-2` / `--chip` | `#efece4` | `#232830` | Inset controls, chips, code blocks, table headers |
| `--surface-3` | `#e6e1d6` | `#2c323c` | Hover/active state for secondary surfaces |
| `--ink` | `#1e2329` | `#eae8e3` | Primary body and heading text (> 13:1 on `--bg`/`--card`) |
| `--ink-2` | `#353c45` | `#c8ccd2` | Secondary emphasis text (> 8:1 on `--bg`/`--card`) |
| `--muted` | `#586069` | `#9ba3ae` | Labels, captions, hints, metadata (≥ 5.4:1 on `--bg`, `--card`, `--chip`) |
| `--line` / `--border` | `#e2ddd2` | `#2b313a` | Card, table, and section dividers |
| `--border-strong` | `#cbc4b5` | `#3d4552` | Input borders on hover, emphasized dividers |
| `--accent` | `#286661` | `#6fd0c8` | Primary interactive accent, links, active states |
| `--accent-hover` | `#1f524e` | `#8ae0d9` | Hover state for primary accent |
| `--accent-soft` | `#e1efed` | `rgba(111, 208, 200, 0.14)` | Soft highlight surface, active pill/row background |
| `--on-accent` | `#fffdf9` | `#121519` | Foreground ink on filled `--accent` buttons (> 6.2:1 in both themes) |
| `--ok` / `--good` / `--built` | `#2d7438` | `#7cd488` | Success, live/fresh status, positive delta |
| `--ok-soft` | `#e3f2e6` | `rgba(124, 212, 136, 0.14)` | Soft success background |
| `--warn` / `--warm` | `#945d14` | `#f0b254` | Caution, stale cache, temperature/solar highlight |
| `--warn-soft` | `#f9eedb` | `rgba(240, 178, 84, 0.14)` | Soft warning/stale background |
| `--danger` / `--err` / `--alert` | `#b42f24` | `#f27d72` | Error, severe alert, destructive action |
| `--danger-soft` | `#fbe6e4` | `rgba(242, 125, 114, 0.14)` | Soft danger/alert background |
| `--info` / `--data` | `#235f86` | `#74c2ec` | Informational callout, precipitation/instrument data |
| `--info-soft` | `#e1eff8` | `rgba(116, 194, 236, 0.14)` | Soft informational background |
| `--code-bg` | `#efece4` | `#232830` | Inline `<code>` and `<pre>` background |

### 2.2 Typography Scale

- `--font-sans`: `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- `--font-mono`: `ui-monospace, "Cascadia Code", "SFMono-Regular", Menlo, Consolas, monospace`

| Token | Size | Typical Usage |
|---|---|---|
| `--text-xs` | `0.75rem` (12px) | Badges, uppercase eyebrows, table column headers, timestamps |
| `--text-sm` | `0.85rem` (13.6px) | Secondary descriptions, form hints, compact buttons, chips |
| `--text-base` | `1rem` (16px) | Body prose, standard form inputs (prevents iOS zoom on focus) |
| `--text-lg` | `1.125rem` (18px) | Card/panel titles, section headings |
| `--text-xl` | `1.35rem` (21.6px) | Sub-hero metrics, modal titles |
| `--text-2xl` | `1.75rem` (28px) | Page titles (`h1`), primary stat tile numbers |
| `--text-3xl` | `clamp(2.2rem, 5vw, 3.5rem)` | Hero instrument readouts (e.g. Weather temperature, Focus clock) |

Utility classes:
- `.mono`: Monospace font family.
- `.tabular`: `font-variant-numeric: tabular-nums` (prevent layout jitter when numbers update).
- `.eyebrow`: `0.74rem`, uppercase, `letter-spacing: 0.07em`, `font-weight: 600`, `color: var(--muted)`.

### 2.3 Spacing, Radius, Elevation & Motion

- **Spacing (`--space-1` to `--space-10`):**
  - `--space-1`: `0.25rem` (4px)
  - `--space-2`: `0.5rem` (8px)
  - `--space-3`: `0.75rem` (12px)
  - `--space-4`: `1rem` (16px)
  - `--space-5`: `1.25rem` (20px)
  - `--space-6`: `1.5rem` (24px)
  - `--space-8`: `2rem` (32px)
  - `--space-10`: `3rem` (48px)
- **Radius:**
  - `--radius-xs`: `6px` (code tags, mini badges)
  - `--radius-sm`: `9px` (inputs, buttons, small tiles)
  - `--radius-md`: `12px` (nested cards, callouts, sub-panels)
  - `--radius-lg`: `16px` (primary cards, panels, dialogs)
  - `--radius-pill`: `999px` (pills, chips, chrome buttons)
- **Elevation:**
  - `--shadow-sm`: `0 1px 2px rgba(24, 20, 14, 0.05)`
  - `--shadow`: `0 1px 3px rgba(24, 20, 14, 0.06), 0 6px 18px rgba(24, 20, 14, 0.04)`
  - `--shadow-lg`: `0 12px 36px rgba(15, 18, 22, 0.16), 0 2px 8px rgba(15, 18, 22, 0.08)`
- **Motion:**
  - `--ease`: `cubic-bezier(0.2, 0, 0, 1)`
  - `--dur-fast`: `120ms`
  - `--dur-med`: `200ms`
  - Automatic `@media (prefers-reduced-motion: reduce)` zeroes all transitions and animations.

---

## 3. Component Catalog (`core/suite.css`)

### 3.1 Top App Bar & Shared Chrome
Every v5 tool begins with a compact 1-or-2-row top navigation bar (`<header class="app-bar topbar">`):
- **Row 1 (`.app-bar-top`):** Always fits on a single line even on `390px` phones.
  - Left: `<a class="back" href="index.html">← suite</a>`
  - Middle (`.app-bar-title`): `<h1>Tool Name</h1>` (with an optional inline status dot `.dot`), truncating gracefully with `text-overflow: ellipsis` on narrow viewports.
  - Right (`.app-bar-actions`): Any compact tool-level action button, the favorite star button (`.fav-btn.icon-btn`, automatically injected by `Suite.theme.init()` inside `.app-bar-actions` before `#themeBtn`), and the theme toggle (`#themeBtn.theme-btn.icon-btn`).
- **Row 2 (`.app-bar-meta`, optional):** Holds contextual subtitle/tagline (`.tag`), active location pill (`.station` / `.loc-pill`), freshness badge (`#updated`), or secondary export/import toolbar controls. Tools that need none of these omit `.app-bar-meta` for a 1-row app bar.

```html
<header class="app-bar topbar">
  <div class="app-bar-top">
    <a class="back" href="index.html">← suite</a>
    <div class="app-bar-title">
      <span class="dot" id="statusDot"></span>
      <h1>Tool Name</h1>
    </div>
    <div class="app-bar-actions">
      <!-- Suite.theme.init() injects .fav-btn.icon-btn inside .app-bar-actions before #themeBtn -->
      <button class="theme-btn icon-btn" id="themeBtn" type="button" title="Toggle light/dark theme" aria-label="Toggle light/dark theme">◐</button>
    </div>
  </div>
  <div class="app-bar-meta">
    <p class="tag">Calm one-sentence explanation of what this tool does and its privacy/data posture.</p>
    <!-- optional location pill, freshness stamp (#updated), or secondary actions -->
  </div>
</header>
```

### 3.3 Cards & Panels
- `.card`: Flexible surface container (`background: var(--card); border: 1px solid var(--line); border-radius: var(--radius-lg); padding: 1.15rem 1.25rem; box-shadow: var(--shadow)`).
- `.panel`: Structured container with optional header/body/footer slots:
  - `.panel-head` (or `.p-label`): Header bar with title (`.panel-title`), metadata, and action links.
  - `.panel-body`: Padded content area (`1rem 1.25rem`).
  - `.panel-foot`: Footer strip with top border.

### 3.4 Buttons
- `.btn`: Base interactive button (`border-radius: var(--radius-sm)`, `padding: 0.52rem 0.95rem`, `font-weight: 600`, `font-size: 0.88rem`, inline-flex with `gap: 0.4rem`).
- Variants:
  - `.btn-primary` / `.btn.primary`: Filled `--accent` with `color: var(--on-accent)`.
  - `.btn-secondary` / `.btn.secondary`: Surface background (`--card`), `--line` border, `--ink` text.
  - `.btn-ghost` / `.btn.ghost`: Transparent background, `--line` border, `--ink-2` text.
  - `.btn-danger` / `.btn.danger`: Subtle danger outline (`--danger` ink and border, `--danger-soft` on hover).
  - `.btn-sm` / `.tbtn`: Compact toolbar button (`padding: 0.35rem 0.75rem; font-size: 0.82rem`).
  - `.btn-icon`: Pill/icon button (`border-radius: var(--radius-pill)`).

### 3.5 Form Controls
- `.field`: Vertical field wrapper (`display: flex; flex-direction: column; gap: 0.32rem`).
- `.field-label` / `.fldlab`: Uppercase eyebrow label (`0.74rem`, `--muted`, `font-weight: 600`).
- `.field-hint` / `.hint`: Helper text (`0.8rem`, `--muted`).
- `.input`, `.select`, `.textarea`: Styled form controls (`background: var(--bg)`, `border: 1px solid var(--line)`, `border-radius: var(--radius-sm)`, `padding: 0.58rem 0.75rem`, `color: var(--ink)`, focus border `--accent` with subtle ring).
- `.search`: Prominent search input with rounded corners and subtle shadow.
- `.inrow`, `.inrow3`, `.input-row`: Responsive multi-column input grids that collapse to 1 column on narrow viewports.

### 3.6 Segmented Controls, Pills & Tabs
- `.seg`: Inline segmented button group (`role="group"`), active button marked with `[aria-pressed="true"]` or `.on`.
- `.pills`: Wrapping row of filter/mode pills (`.pill`, `.pill.on`, `.pill.tog.on`).
- `.tabs`: Horizontally scrollable or wrapping tab bar (`.tab`, `.tab[aria-pressed="true"]` or `.tab.on`).

### 3.7 Badges, Chips & Freshness Indicators
- `.chip` / `.badge`: Compact pill badge (`font-size: 0.74rem`, `padding: 0.16rem 0.58rem`, `border-radius: var(--radius-pill)`).
- Semantic variants:
  - `.chip.good` / `.badge-ok` / `.badge-fresh`: Green/accent positive or live status.
  - `.chip.warn` / `.badge-warn` / `.badge-stale`: Amber warning or cached/stale status.
  - `.chip.err` / `.badge-danger` / `.badge-offline`: Red error or offline status.
  - `.badge-info`: Blue informational status.
  - `.badge-beta`: Beta lab indicator.
- `.dot`: Status indicator circle (`ok` / `built`, `.stale`, `.err`).
- `.loc-pill`: Interactive pill showing active shared location (`📍 City, ST`) linking to Settings or opening a location modal.

### 3.8 Stat Tiles & Metrics
- `.stat-grid` / `.stats`: Responsive grid of summary figures.
- `.stat-tile` / `.res`: Boxed metric card with `.stat-label` (eyebrow), `.stat-value` (large tabular number), and `.stat-sub` (unit or delta).
- `.metrics` / `.metric`: Border-divided instrument grid for dense dashboards (e.g., Weather Station).

### 3.9 Tables
- `.table-wrap` / `.tablebox`: Horizontal scroll wrapper (`overflow-x: auto`) with clean border.
- `.table`: Full-width table with uppercase `.eyebrow` headers, `tabular-nums` numeric cells, and subtle row hover.

### 3.10 Callouts & Alerts
- `.callout` / `.alert`: Left-accented banner for contextual notices (`border-left: 4px solid ...`, `border-radius: var(--radius-md)`, `padding: 0.85rem 1.05rem`).
- Variants: `.callout-info`, `.callout-ok`, `.callout-warn`, `.callout-danger` (and `.alert`).

### 3.11 Skeleton Loaders, Empty/Error States, Toasts & Dialogs
- `.skel`: Shimmering placeholder block (respects `prefers-reduced-motion`).
- `.state-box` / `.msg`: Centered state card with title (`.state-title` / `.big`), description (`.state-desc`), technical detail (`.detail`), and action buttons (`.state-actions`).
- `.backdrop` + `.modal`: Accessible modal dialog (`role="dialog" aria-modal="true"`), dismissible via `Escape` and backdrop click.
- `.toast-region` + `.toast`: Non-blocking polite notification banner managed by `Suite.ui.toast()`.

---

## 4. Page Layout Patterns

Every tool in Local Suite 5 follows one of five standard layout archetypes:

1. **Single-Panel Tool (`.wrap-sm`, max-width `760px`):**
   - `.app-bar` → `.page-header` → one primary `.card`/`.panel` → `footer`.
   - Used for focused single-purpose utilities (`password`, `hash`, `qr`, `random`, `ics`).
2. **Dashboard Tool (`.wrap-wide`, max-width `1240px`):**
   - `.app-bar` with live status dot, active location pill, and freshness stamp → optional alerts banner → multi-column `.grid` / `.grid-2` of `.panel` instruments → `footer`.
   - Reference implementation: `tools/weather.html`.
3. **List/Detail or Split Workspace Tool (`.app-shell`, full-viewport or `.wrap-wide`):**
   - `.app-bar` with inline action `.toolbar` → `.split-layout` (`.sidebar` list + `.editor-wrap` / detail pane) → compact `footer`.
   - Reference implementation: `tools/notes.html`.
4. **Form / Calculator / Workbench Tool (`.wrap`, max-width `940px`):**
   - `.app-bar` → `.page-header` → mode `.pills` or `.tabs` → active workbench `.card` with `.inrow` inputs and `.stat-grid` / `.results` output tiles → `footer`.
   - Reference implementations: `tools/convert.html`, `tools/settings.html`.
5. **Map / Canvas / Media Tool (`.wrap-wide`, max-width `1180px`):**
   - `.app-bar` → control `.toolbar` → primary visual viewport (`.panel` housing `<svg>`, `<canvas>`, `<img>`, or `<video>`) + companion data table/cards → `footer`.

---

## 5. State Patterns & `Suite.ui` Helpers

Tools must never render a blank box when loading, empty, offline, missing an API key, or missing a saved location. `core/suite.js` exposes `Suite.ui`:

- **`Suite.ui.state(container, { kind, title, message, detail, actions })`**
  - `kind: "loading"`: Renders shimmer skeleton + calm loading status.
  - `kind: "empty"`: Renders a calm empty state explaining what will appear here.
  - `kind: "error"`: Renders a clear failure message, technical `.detail`, and retry/setup action.
  - `kind: "offline"`: Renders an offline notice when no cached data is available.
  - `kind: "needs-key"`: Explains which free API key is needed and links to `settings.html#keysCard` (and provider signup).
  - `kind: "needs-location"`: Prompts the user to set a location via `settings.html#prefsCard` or tool-local picker.
- **`Suite.ui.freshness(targetEl, { t, stale, fromCache, label })`**
  - Renders an honest timestamp badge:
    - Live fetch: `Updated 2:15 PM` (`.badge-fresh`)
    - Fresh cache: `Cached · 2:15 PM` (`.badge-ok`)
    - Stale offline fallback: `Offline — cached from 2:15 PM` (`.badge-stale`)
- **`Suite.ui.toast(message, { kind = "ok", duration = 2600 })`**
  - Displays a polite, auto-dismissing status toast (`aria-live="polite"`).

---

## 6. Accessibility Rules (Non-Negotiable)

1. **Contrast:** Every text/background pair must meet WCAG AA (≥ 4.5:1 for normal text, ≥ 3:1 for large text). Filled accent controls (`background: var(--accent)`) MUST use `color: var(--on-accent)` (or `var(--bg)`), never hardcoded `#fff`.
2. **Keyboard Navigation:** Every interactive control must be reachable via `Tab`, show a clear `:focus-visible` outline (`2px solid var(--accent)`), and support `Enter`/`Space` activation. Modals and popovers close on `Escape`.
3. **Screen-Reader Announcements:** Async result containers, status lines, and filter counts must be registered with `Suite.liveRegion(el)` (`aria-live="polite"`).
4. **Labels:** Every `<input>`, `<select>`, `<textarea>`, and icon-only `<button>` must have an explicit `<label for="...">` or `aria-label`. Toggle buttons must maintain `aria-pressed="true|false"`.
5. **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables all non-essential transitions and shimmer animations in `core/suite.css`.

---

## 7. Responsive Rules

- **Phone (`360px – 640px`):**
  - Zero horizontal page overflow (`document.documentElement.scrollWidth <= document.documentElement.clientWidth`).
  - Multi-column grids (`.grid`, `.grid-2`, `.inrow`, `.inrow3`) collapse cleanly to `1fr`.
  - Wide tables wrap in `.table-wrap` (`overflow-x: auto`).
  - App bar wraps gracefully; touch targets are at least `36px` tall.
- **Tablet (`641px – 1024px`):**
  - 2-column grids activate; sidebars narrow proportionally or stack cleanly.
- **Desktop (`1025px – 1440px+`):**
  - Content stays centered within readable max-widths (`.wrap-sm` `760px`, `.wrap` `960px`, `.wrap-lg` `1100px`, `.wrap-wide` `1280px`) with generous outer padding (`clamp(1rem, 2.5vw, 2.25rem)`).
