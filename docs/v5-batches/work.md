# Local Suite 5 — Batch Report: `work` (`random`, `calc`, `checklists`, `recipes`)

Branch: `v5-batch-work`

---

## 1. `random` — Decision Maker (`tools/random.html`)

### Improvements Made
- **v5 Design System & App Bar:** Migrated shell to `.tool-shell.wrap` and `.app-bar.topbar` with `.app-bar__back`, `.app-bar__title`, and `.app-bar__actions` (`#themeBtn`), replacing legacy token variables with v5 tokens (`--bg-canvas`, `--bg-elevated`, `--bg-subtle`, `--text-primary`, `--text-secondary`, `--text-muted`, `--border-subtle`, `--border-default`, `--accent`, `--accent-soft`, `--accent-text`, `--radius-*`, `--space-*`).
- **Keyboard Tab Navigation:** Added Left/Right arrow-key roving focus and switching across `#tabs` (`role="tablist"`).
- **Quick Dice Presets:** Added quick-roll preset pills (`1d6`, `2d6`, `1d20`, `4d6`, `1d100`) via `.dice-presets` that set `#diceCount` and `#diceSides` and roll immediately.
- **Click-to-Copy Outputs:** Made `#diceTotal`, `#numResult`, and `#spinResult` keyboard-focusable (`role="button"`, `tabindex="0"`) with click/Enter/Space copy to clipboard and `Suite.ui.toast` confirmation.
- **Coin Mode Enhancements:** Made the `.coin` visual clickable/focusable to trigger a flip directly, and added a `Flip ×10` batch button (`#flipCoin10`) that runs 10 cryptographic flips and logs the batch breakdown.
- **Spinner Enhancements:** Added a `Shuffle slices` button (`#shuffleSpin`) using a cryptographic Fisher–Yates shuffle on `#spinInput` lines.
- **Pick-from-List & Log Copy:** Added `Copy picked` (`#copyPicked`) in Pick-from-list and `copy` (`#copyLog`) in the Recent results log.

### Bugs Fixed
- **Spinner Wheel Theme Redraw Bug:** Toggling light/dark theme via `#themeBtn` previously left the `<canvas id="wheel">` rendered with stale stroke/fill colors from the prior theme until the user edited slices or spun the wheel. Added a click listener on `#themeBtn` (`requestAnimationFrame(drawWheel)`) so the canvas immediately redraws with updated CSS custom properties.

### Tests Changed
- None (`tests/interactions/random.mjs` passed unmodified).

---

## 2. `calc` — Calculator & Percentage Workbench (`tools/calc.html`)

### Improvements Made
- **v5 Design System & App Bar:** Migrated shell to `.tool-shell.wrap` and `.app-bar.topbar` with `.app-bar__back`, `.app-bar__title`, and `.app-bar__actions` (`#themeBtn`), and replaced legacy tokens with v5 tokens and tabular monospace hierarchy.
- **Mode Switcher Keyboard Navigation:** Added Left/Right arrow-key switching across `#modes` (`role="tablist"`).
- **Tape Keyboard Navigation & Actions:** Added Up/Down arrow-key focus navigation between tape expression rows and `Backspace` on an empty row to delete it (when more than one row exists) and focus the previous row. Added `+ Add line` (`#tapeAdd`) and `Copy tape` (`#tapeCopy`) buttons.
- **Live Running Tape Summary Bar:** Added `#tapeSummary` below `#tape` showing running `Sum`, `Avg`, and valid `Lines` count whenever 2 or more lines evaluate to finite numbers.
- **Click-to-Copy Results:** Clicking any tape result `.tres` or number-base `.bgrid .v` cell copies the value to the clipboard and triggers `Suite.ui.toast("Copied to clipboard")`.
- **Mode Workbench Actions:**
  - **Tip & split:** Highlighted active quick-tip preset button (`.qtip.active`) matching `#tipPct` and added `Copy summary` (`#tipCopy`).
  - **Unit price:** Added `Reset` (`#upReset`) to clear all unit-price comparison inputs back to defaults.
  - **Duration:** Added `Copy timesheet` (`#durCopy`) and `Clear` (`#durClear`).

### Bugs Fixed
- **Custom Tip Input Sync:** Typing a custom percentage in `#tipPct` now updates `.qtip.active` state so quick-tip preset buttons accurately reflect whether a preset percentage is active.

### Tests Changed
- None (`tests/interactions/calc.mjs` passed unmodified).

---

## 3. `checklists` — Checklist & Routine Tracker (`tools/checklists.html`)

### Improvements Made
- **v5 Design System & App Bar:** Migrated shell to `.tool-shell.wrap` and `.app-bar.topbar` with `.app-bar__back`, `.app-bar__title`, and `.app-bar__actions` (`#themeBtn`). Organized controls into `.toolbar-card` and list rows inside `.items-panel` with v5 elevation, borders, and spacing tokens.
- **Completion State Feedback:** Styled `.progress-card.complete` with `--status-ok` border/accent fill when 100% of items in the active checklist are checked.
- **Duplicate Checklist (`#dupBtn`):** Added a `Duplicate` toolbar action that deep-clones the active checklist (generating fresh item IDs and resetting `done: false`) and switches to the copy.
- **Copy as Markdown (`#copyMdBtn`):** Added a `Copy MD` toolbar action that formats the current checklist as a GitHub-flavored Markdown task list (`- [x]` / `- [ ]`) and copies it to the clipboard with `Suite.ui.toast` feedback.
- **Keyboard & Toast Polish:** Added `Escape` key dismissal when `#confirmBar` is open and toast notifications for duplicate, export, import, and Markdown copy actions.

### Bugs Fixed
- None found in existing logic; preserved exact `aria-label` set on `#items .iconbtn` (`Move item up`, `Move item down`, `Edit item`, `Delete item`) and all `suite.checklists.data` / `suite.checklists.active` storage invariants.

### Tests Changed
- None (`tests/interactions/checklists.mjs` passed unmodified).

---

## 4. `recipes` — Recipe Box (`tools/recipes.html`)

### Improvements Made
- **v5 Design System & App Bar:** Migrated shell to `.tool-shell.wrap` and `.app-bar.topbar.noprint` with `.app-bar__back`, `.app-bar__title`, and `.app-bar__actions` (`#themeBtn`), using v5 tokens and card surfaces across list, editor, and viewer views.
- **Live Recipe Search/Filter (`#recipeSearch`):** Added a search input in `#listView` that filters recipe cards in real time by title or ingredient text, with a clear empty-filter message when no recipes match.
- **Quick Scale Multiplier Pills (`#scalePills`):** Added `×½`, `1×`, `×2`, and `×3` quick-multiplier buttons inside `.stepper` alongside the `−` / `+` buttons and `Reset (base N)` button, with active state highlighting when current servings match a multiplier of `baseServings`.
- **2-Column Responsive Viewer & Editor Layouts:** Arranged `#viewView` `.recipe-body` into a side-by-side Ingredients + Steps layout on desktop (`>680px`) that collapses cleanly to a single column on mobile and print, and grouped Title + Base Servings into `.edit-top-row` in `#editView`.
- **Copy Recipe as Markdown (`#copyRecipeBtn`):** Added a `Copy recipe` button in `.vactions` that copies the scaled recipe (title, servings, scaled ingredients, and numbered steps) as clean Markdown with `Suite.ui.toast` feedback.
- **Editor Keyboard Shortcut:** Added `Ctrl+Enter` / `Cmd+Enter` inside `#editForm` to save the recipe directly.

### Bugs Fixed
- Preserved `@media print` isolation (`.noprint`, `.topbar`, `header`, `footer`, `.vactions`, `.stepper`, `#status` hidden; `.recipe-card` clean and unbordered) while ensuring `.recipe-body` prints in a clean single-column flow.

### Tests Changed
- None (`tests/interactions/recipes.mjs` passed unmodified).

---

## Verification Results

- `python3 build.py && python3 build.py --check`: **PASS** (all 13 static gates + negative tests green, 0 warnings)
- `(cd tests && for t in random calc checklists recipes; do node verify-tool.mjs $t || echo FAIL $t; done)`:
  - `random`: **PASS** (`ok: true`, `errors: []`)
  - `calc`: **PASS** (`ok: true`, `errors: []`)
  - `checklists`: **PASS** (`ok: true`, `errors: []`)
  - `recipes`: **PASS** (`ok: true`, `errors: []`)
- `node tests/smoke.mjs`: **PASS** (all 108 pages green)
- `git diff --check`: **PASS** (no whitespace or formatting errors)
- Visual inspection of `tests/evidence/v5-batch-work/{random,calc,checklists,recipes}-{desktop-light,phone-dark}.png`: **PASS** (`0px` horizontal overflow across all 8 captures; clean light/dark contrast and responsive alignment at `1440×900` and `390×844`).

## Known Issues
- None.

## Manifest Requests
- None (no new network hosts, storage keys outside existing policies, or manifest metadata changes required).
