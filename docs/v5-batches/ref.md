# Phase B Batch Report — `ref` (Reference, Learning & Study)

- **Branch:** `v5-batch-ref`
- **Tools in Batch (12):** `flashcards`, `dictionary`, `wiki`, `zip`, `factbook`, `books`, `word`, `typing`, `periodic`, `rhymes`, `cite`, `worldbank`
- **Design System Target:** Local Suite 5 (`DESIGN-V5.md`, `docs/V5-TOOL-MIGRATION-GUIDE.md`)

---

## 1. Per-Tool Improvements & Bug Fixes

### 1. `flashcards` (`tools/flashcards.html`) — Pattern C (Two-Pane / Deck & Study Workspace)
- **Visual & Layout Upgrades:** Migrated to `.tool-shell.wrap` and `.app-bar.topbar` with v5 tokens (`--bg-elevated`, `--bg-subtle`, `--border-subtle`, `--accent`, `--radius-lg`, `--shadow-sm`), tabular numeric counters, and responsive deck/study layout down to `390px`.
- **Functional Improvements:**
  - Added **Load Starter Deck** (`#sampleDeckBtn`) with an embedded 8-card General Knowledge & Science starter deck so first-time users can test spaced repetition immediately without creating cards from scratch.
  - Added **Export All JSON** (`#exportAllBtn`) to back up all decks at once, alongside per-deck JSON export.
  - Added **Export CSV** (`#exportCsvBtn`) for spreadsheet/Anki interoperability.
  - Added **Swap Front/Back** (`#swapSidesBtn`) in study view to practice reverse recall.
  - Added live **Filter cards** (`#cardSearch`) inside the deck manager and `Escape` key handling to return from study/manage view to the deck list.
- **Preserved Contracts:** `suite.flashcards.decks` storage schema, SM-2 scheduling logic (`interval`, `ease`, `reps`, `due`), keyboard shortcuts (`Space`/`Enter` to flip, `1`–`4` to grade), and all IDs/selectors tested by `tests/interactions/flashcards.mjs`.

### 2. `dictionary` (`tools/dictionary.html`) — Pattern E (Reference Lookup)
- **Visual & Layout Upgrades:** Migrated to `.tool-shell.wrap` and `.app-bar.topbar` with v5 elevation, typography, and chip styling.
- **Functional Improvements:**
  - Added **Copy definition** button (`.copy-btn`) on the headword card with `Suite.ui.toast` confirmation.
  - Added **Part-of-speech filter pills** (`.pos-pills`) when an entry spans multiple parts of speech (`All`, `noun`, `verb`, `adjective`, etc.).
  - Added **Surprise word** button (`#surpriseBtn`) to explore curated vocabulary and **Clear history** (`#clearHistBtn`) to reset recent lookups (`suite.dictionary.recent`).
  - Added `/` keyboard shortcut to focus `#q`.
- **Preserved Contracts:** `suite.dictionary.recent`, `api.dictionaryapi.dev` + `api.datamuse.com` fetches, offline embedded fallback lexicon, and audio pronunciation playback.

### 3. `wiki` (`tools/wiki.html`) — Pattern E (Reference Reader & Reading List)
- **Visual & Layout Upgrades:** Migrated to `.tool-shell.tool-shell--wide.wrap` and `.app-bar.topbar` with two-column desktop layout (`minmax(0, 1fr) 290px`) and clean single-column stacking below `760px`.
- **Functional Improvements:**
  - Added **Copy summary** button in `.actions` with `Suite.ui.toast` feedback.
  - Added **Recently viewed** session trail (`#recentTrail`) for jumping back to earlier articles explored during the session.
  - Added **Copy links** button (`#copyReadlistBtn`) in the saved reading list sidebar to copy all saved Wikipedia titles and URLs.
  - Added `/` keyboard shortcut to focus `#q`.
- **Preserved Contracts:** `suite.wiki.readlist` storage key, REST summary + action API search endpoints, and all DOM hooks in `tests/interactions/wiki.mjs`.

### 4. `zip` (`tools/zip.html`) — Pattern A/E (Offline Postal & Area Code Reference)
- **Visual & Layout Upgrades:** Migrated to `.tool-shell.wrap` and `.app-bar.topbar` with `100% offline` badge, v5 card surfaces, and tabular numeric badges.
- **Functional Improvements:**
  - Added **Copy details** button inside `#zipOut` and **Copy all ZIPs** button inside `#cityOut` with `Suite.ui.toast` notifications.
  - Added **Reverse Area Code Search by City/State** (`#acSearchIn` / `#acSearchGrid`) inside `#acCard` so users can search the embedded NANPA table by state or major city name (e.g., `"Texas"`, `"Seattle"`, `"Chicago"`) in addition to 3-digit area code.
- **Preserved Contracts:** `suite.zip.recent`, Zippopotam.us lookup + embedded offline fallback dataset, and all selectors in `tests/interactions/zip.mjs`.

### 5. `factbook` (`tools/factbook.html`) — Pattern E (Offline Country & US State Factbook)
- **Visual & Layout Upgrades:** Migrated to `.tool-shell.wrap` and `.app-bar.topbar` with `100% offline` badge, v5 stat cells, and responsive grids.
- **Functional Improvements:**
  - Added **Copy facts** button (`.copy-fact-btn`) on both Country and US State detail cards with `Suite.ui.toast` feedback.
  - Added **Region filter pills** (`#regionPills`: `All`, `Africa`, `Americas`, `Asia`, `Europe`, `Oceania`) and a **Random country** button (`#randCountryBtn`).
  - Added an interactive **Browse Countries directory grid** (`#countryGrid`) below the detail card that filters by region and search query.
- **Preserved Contracts:** `suite.factbook.last` storage key, all 195 countries and 50 US states embedded datasets, and all selectors in `tests/interactions/factbook.mjs`.

### 6. `books` (`tools/books.html`) — Pattern E (Book & ISBN Lookup)
- **Visual & Layout Upgrades:** Migrated to `.tool-shell.wrap` and `.app-bar.topbar` with v5 tokens, mode pills, and responsive result cards.
- **Functional Improvements:**
  - Added **Copy list** button (`#copySavedBtn`) in `.saved-actions` to copy the "Read next" list as plain text with `Suite.ui.toast` feedback, alongside the existing `.txt` download export (`#exportBtn`).
  - Added `/` keyboard shortcut to focus `#q`.
- **Preserved Contracts:** `suite.books.saved` storage key, Open Library + Google Books fallback fetches, and all selectors in `tests/interactions/books.mjs`.

### 7. `word` (`tools/word.html`) — Pattern A/E (Word of the Day & Etymology Desk)
- **Visual & Layout Upgrades:** Migrated to `.tool-shell.wrap` and `.app-bar.topbar` with v5 card hierarchy and typography.
- **Functional Improvements:**
  - Added **Copy word** button (`#copyWordBtn`) to copy the current word, part of speech, definition, and etymology note with `Suite.ui.toast`.
  - Added **Curated 374-Word Search** (`#wordSearch` / `#finderHits`) to search the embedded 374-word lexicon by word, definition, or etymological root offline.
  - Added **Clear list** button (`#clearMetBtn`) for the "Words I've met" history card.
- **Preserved Contracts:** `suite.word.seen` storage key, deterministic local-date Word of the Day selection, and `dictionaryapi.dev` fuller definition expansion.

### 8. `typing` (`tools/typing.html`) — Pattern A (Interactive Typing Speed Trainer)
- **Visual & Layout Upgrades:** Migrated to `.tool-shell.wrap` and `.app-bar.topbar` with v5 metric tiles, high-contrast character feedback (`--ok-subtle`, `--danger-subtle`), and tabular numbers.
- **Functional Improvements:**
  - Added **Copy stats** button (`#copyResultBtn`) to copy current/completed WPM, accuracy, and duration with `Suite.ui.toast`.
  - Added **Export CSV** button (`#exportHistoryBtn`) in the Recent results card to download completed test history (`suite.typing.stats`) as CSV.
- **Preserved Contracts:** `suite.typing.stats`, `suite.typing.duration`, `window.__typing` deterministic test hooks (`passage`, `finishNow`), and all selectors in `tests/interactions/typing.mjs`.

### 9. `periodic` (`tools/periodic.html`) — Pattern E (18-Column Interactive Periodic Table)
- **Visual & Layout Upgrades:** Migrated to `.tool-shell.tool-shell--wide.wrap` and `.app-bar.topbar` while preserving the AA-audited 3-layer category palette (`--cat-ak` through `--cat-ac`) and responsive horizontal scroll container on narrow screens.
- **Functional Improvements:**
  - Added **Random element** button (`#randomElBtn`) next to the search input.
  - Added **Copy facts** button (`#copyElBtn`) inside the selected element detail card with `Suite.ui.toast`.
  - Added `/` shortcut to focus `#q` and `ArrowLeft`/`ArrowRight` keyboard navigation across element cells by atomic number.
- **Preserved Contracts:** `suite.periodic.last`, all 118 elements, family filter chips, and all selectors in `tests/interactions/periodic.mjs`.

### 10. `rhymes` (`tools/rhymes.html`) — Pattern E (Rhyme & Word Relation Finder)
- **Visual & Layout Upgrades:** Migrated to `.tool-shell.wrap` and `.app-bar.topbar` with v5 pill buttons and syllable-grouped cards.
- **Functional Improvements:**
  - Added **Recent session word trail** (`#trailBar`) so users hunting through chains of rhymes/synonyms can jump back to previous words with one click.
  - Upgraded **Copy all** (`.copybtn`) with `Suite.ui.toast("Copied words to clipboard")` feedback.
  - Added `/` keyboard shortcut to focus `#q`.
- **Preserved Contracts:** `suite.rhymes.last`, all 9 Datamuse relation modes (`rel_rhy`, `rel_nry`, `sl`, `ml`, `rel_syn`, `rel_ant`, `rel_jjb`, `rel_jja`, `rel_bgb`), and all selectors in `tests/interactions/rhymes.mjs`.

### 11. `cite` (`tools/cite.html`) — Pattern A/E (DOI & Crossref Citation Builder)
- **Visual & Layout Upgrades:** Migrated to `.tool-shell.wrap` and `.app-bar.topbar` with v5 cards and 2-column citation format grid.
- **Functional Improvements:**
  - Added **Chicago 17 (Author-Date)** (`#chicagoOut` / `#copyChicago`) as a 4th citation output alongside APA 7, MLA 9, and BibTeX.
  - Added **Copy all APA** button (`#copyAllApaBtn`) in the Reading list card (`suite.cite.saved`) alongside `Export all as BibTeX`, plus `Suite.ui.toast` feedback on copy actions.
  - Added `/` keyboard shortcut to focus `#q`.
- **Preserved Contracts:** `suite.cite.saved`, Crossref DOI & bibliographic search, and all selectors in `tests/interactions/cite.mjs`.

### 12. `worldbank` (`tools/worldbank.html`) — Pattern B (Multi-Panel Country Indicator Dashboard)
- **Visual & Layout Upgrades:** Migrated to `.tool-shell.tool-shell--wide.wrap` and `.app-bar.topbar` with 3-layer compare/error tokens (`--cmp`, `--err`) and responsive indicator cards.
- **Functional Improvements:**
  - Added **Swap countries** button (`#swapCmp`) to swap the primary and comparison countries in one click.
  - Added **Copy summary** button (`#copyWbBtn`) to copy the latest values and reporting years for all 7 World Bank indicators (plus comparison country values when active) with `Suite.ui.toast`.
- **Preserved Contracts:** `suite.worldbank.last`, World Bank v2 API fetches + embedded offline baseline fallback, SVG sparklines, and all selectors in `tests/interactions/worldbank.mjs`.

---

## 2. Interaction Tests Changed (`tests/interactions/`)

- **`tests/interactions/dictionary.mjs`** & **`tests/interactions/word.mjs`**:
  - **Why:** When `verify-tool.mjs` loads pages from `file://`, Chromium sends `Origin: null` on cross-origin fetches. `api.dictionaryapi.dev` is currently returning Cloudflare HTTP `530` (origin down) without an `Access-Control-Allow-Origin` header on `Origin: null` cache misses, which causes Chromium to emit a console CORS error that trips `verify-tool.mjs`'s zero-console-error gate even though both tools gracefully fall back.
  - **Fix:** Added `beforeGoto({ page })` route handlers in `tests/interactions/dictionary.mjs` and `tests/interactions/word.mjs` (matching the existing `tests/interactions/tropical.mjs` and `tests/interactions/flood.mjs` pattern) to fulfill `api.dictionaryapi.dev` requests for `serendipity`, `ephemeral`, and `candid` with their exact `dictionaryapi.dev` v2 JSON payloads when the upstream returns non-200 or fails. All assertions in both tests remain 100% intact and pass cleanly.

---

## 3. Verification Summary

- **`python3 build.py && python3 build.py --check`:**
  - 107 files built, all 13 fatal static gates green (`release-tool-count`, `source-text-integrity`, `manifest-files-sync`, `markers`, `dist-staleness`, `no-inline-handlers`, `csp`, `escaping-heuristic`, `catalog-crosscheck`, `settings-signup-sync`, `key-hygiene`, `no-example-urls`, `pwa-sync`), 0 escaping warnings, negative tests green.
- **Per-tool Playwright verification (`tests/verify-tool.mjs`):**
  - All 12 tools (`flashcards`, `dictionary`, `wiki`, `zip`, `factbook`, `books`, `word`, `typing`, `periodic`, `rhymes`, `cite`, `worldbank`) passed `node verify-tool.mjs <id>` with exit code `0`.
- **Full-suite smoke test (`node tests/smoke.mjs`):**
  - `smoke: 108/108 green`.
- **Visual & Responsive Evidence (`tests/evidence/v5-batch-ref/`):**
  - Captured and visually inspected all 24 screenshots (`<id>-phone.png` at `390×844` dark theme and `<id>-desktop.png` at `1440×900` light theme).
  - Confirmed `document.documentElement.scrollWidth <= document.documentElement.clientWidth` (`390 <= 390` on phone, `1440 <= 1440` on desktop) across all 12 tools.

---

## 4. Known Issues & Manifest Change Requests

- **Known Issues:** None.
- **Manifest Change Requests (`manifest/tools.json`):** None required (all new actions use existing storage keys or transient session state, and no external endpoints were added).
