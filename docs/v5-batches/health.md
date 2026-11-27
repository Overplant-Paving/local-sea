# Local Suite 5 — Batch Report: Health & Emergency (`v5-batch-health`)

**Branch:** `v5-batch-health`
**Tools Migrated (7):** `emergency`, `illness`, `medicine`, `foodrecalls`, `nutrition`, `body`, `healthlog`
**Build & Gate Status:** `python3 build.py && python3 build.py --check` — 13/13 fatal gates pass, 0 warnings
**Verification Status:** `verify-tool.mjs` green across all 7 tools; `tests/smoke.mjs` green

---

## Tool-by-Tool Summary

### 1. `emergency` — Emergency Preparedness & First-Aid Reference (`tools/emergency.html`)
- **Design & UX Improvements:**
  - Migrated shell to `.tool-shell.wrap` and `.app-bar.topbar` with sticky glass topbar and refined v5 typography, spacing, and card surfaces (`--r-lg`, `--r-md`, `--shadow-xs`).
  - **Quick Topic Filter (`#topicFilter`):** Real-time keyword filter across all 10 emergency topics (CPR, Choking, Severe Bleeding, Burns, Stroke FAST, Poisoning, Outage, Go-Bag, Car Kit, Family Card) with match counter (`#topicFilterCount`) and `Escape` to clear.
  - **CPR Compression & 30:2 Cycle Counter (`#metroStats`):** Live counter tracking total compressions and 30:2 cycle progress (`1..30 / 30`) alongside the 110 BPM WebAudio/visual metronome, resetting cleanly on stop.
  - **Family Emergency Card Completion & Copy (`#cardFillBadge`, `#copyCardBtn`):** Live `X / 11 fields` completion badge and one-click `"Copy text"` action with `Suite.ui.toast` confirmation alongside print/reset.
- **Bugs Fixed / Contract Preservation:**
  - Preserved byte-for-byte text parity on all 10 first-aid and checklist sections (`CONTENT_SEL` in `tests/interactions/emergency.mjs`) by keeping `#metroStats` empty at initial load and placing `#topicFilter` outside `<main>`.
  - Ensured every input in the page has an explicit `<label for>` or `aria-label`.
- **Tests Changed:** None required; existing `tests/interactions/emergency.mjs` passes in full.
- **Verification:** `node verify-tool.mjs emergency` — PASS (0 console errors, 0 page errors, 0 overflow at 390×844 & 1440×900).

---

### 2. `illness` — Respiratory Illness Activity (`tools/illness.html`)
- **Design & UX Improvements:**
  - Migrated shell to `.tool-shell.wrap` and `.app-bar.topbar` with `Suite.ui.freshness($("freshnessBadge"), ...)` timestamp indicator in the app bar after CDC Socrata fetches succeed.
  - **Time-Window Selector (`#rangeSeg`):** Added segmented time-range filter (`All history`, `Last 6 mo`, `Last 90 d`) that dynamically slices both the NWSS wastewater percentile chart and NHSN hospital admissions chart without extra network calls.
  - **Visual 4-Tier Activity Bar (`.tier-bar` + `.tier-pin`):** Added a 5-segment CDC activity spectrum bar (Minimal / Low / Moderate / High / Very High) with a live position marker pin on the wastewater card.
  - **Window Peak & Admissions Badges (`#wwPeakBadge`, `#admTotalBadge`):** Added tabular-numeral summary pills showing the window peak percentile and combined weekly COVID-19 + Influenza + RSV hospital admissions.
  - **Copy Summary (`#copySummaryBtn`):** Copies a plain-text respiratory illness snapshot for the selected state to the clipboard with `Suite.ui.toast`.
- **Bugs Fixed / Contract Preservation:**
  - Preserved all Socrata dataset endpoints (`2ew6-ywp6`, `mpgq-jmmr`), state selection persistence (`suite.illness.state`), and SVG chart ARIA labels/paths.
- **Tests Changed:** None required; existing `tests/interactions/illness.mjs` passes in full.
- **Verification:** `node verify-tool.mjs illness` — PASS (0 console errors, 0 page errors, 0 overflow at 390×844 & 1440×900).

---

### 3. `medicine` — Medicine Label Lookup (`tools/medicine.html`)
- **Design & UX Improvements:**
  - Migrated shell to `.tool-shell.wrap` and `.app-bar.topbar` with `Suite.ui.freshness($("freshnessBadge"), ...)` badge updated on openFDA responses.
  - **Starter Empty State with Quick-Lookup Chips (`#emptyState`):** Added an initial orientation state with one-click example medication pills (`ibuprofen`, `acetaminophen`, `loratadine`, `amoxicillin`, `omeprazole`, `metformin`) that hides automatically once a search runs.
  - **Label Section Toolbar (`.label-tools`):** Added an inline section filter (`#secFilter`, with `Escape` clear) to filter long FDA monographs by keyword, an `"Expand all / Collapse all"` toggle (`#toggleAllBtn`), and a `"Copy summary"` button (`#copyDrugBtn`) with `Suite.ui.toast`.
  - **Clear History Action (`#clearHistBtn`):** Added a `"Clear recent"` button in the `.hist-bar` wrapper alongside `#history` to wipe `suite.medicine.history`.
- **Bugs Fixed / Contract Preservation:**
  - Kept `#clearHistBtn` outside `#history` so `#history button` in `tests/interactions/medicine.mjs` exclusively selects recent search term chips.
- **Tests Changed:** None required; existing `tests/interactions/medicine.mjs` passes in full.
- **Verification:** `node verify-tool.mjs medicine` — PASS (0 console errors, 0 page errors, 0 overflow at 390×844 & 1440×900).

---

### 4. `foodrecalls` — Food & Allergy Recalls (`tools/foodrecalls.html`)
- **Design & UX Improvements:**
  - Migrated shell to `.tool-shell.wrap` and `.app-bar.topbar` with `Suite.ui.freshness($("freshnessBadge"), ...)` badge in the app bar.
  - **Keyword / Allergen Search (`#qFilter`):** Added instant client-side filtering across recalling firm, product description, reason for recall (e.g., `"milk"`, `"peanut"`, `"listeria"`, `"salmonella"`), and distribution pattern, with `Escape` to clear.
  - **Class I / II / III Breakdown Pills (`#classCounts`):** Displays live counts of Class I (serious/life-threatening), Class II, and Class III recalls in the current state/filter view.
  - **Copy Recall List (`#copyRecallsBtn`):** Copies the currently visible recall entries to the clipboard with `Suite.ui.toast`.
- **Bugs Fixed / Contract Preservation:**
  - Preserved `.r .desc` as a plain text node with 0 child elements (`d.children.length === 0`) and `Suite.esc` escaping on all interpolated fields.
- **Tests Changed:** None required; existing `tests/interactions/foodrecalls.mjs` passes in full.
- **Verification:** `node verify-tool.mjs foodrecalls` — PASS (0 console errors, 0 page errors, 0 overflow at 390×844 & 1440×900).

---

### 5. `nutrition` — Food & Nutrition Lookup (`tools/nutrition.html`)
- **Design & UX Improvements:**
  - Migrated shell to `.tool-shell.wrap` and `.app-bar.topbar` with `Suite.ui.freshness($("freshnessBadge"), ...)` badge in the app bar.
  - **Starter Empty State with Quick-Search Chips (`#emptyState`):** Added quick-search food chips (`apple`, `banana`, `salmon`, `avocado`, `oats`, `egg`, `almonds`, `greek yogurt`) prior to the first query.
  - **Custom Gram Scaling Input (`input.custom-g`):** Added a per-card custom gram weight input (`1–5000 g`) in `.basis-row` alongside `.basis` so users can scale all 14 nutrients to any arbitrary portion weight in real time.
  - **Macro Calorie Share Bar (`.macro-bar`):** Added a visual 3-segment horizontal bar + percentage legend showing the calorie distribution across Protein (`4 kcal/g`), Carbohydrates (`4 kcal/g`), and Fat (`9 kcal/g`).
  - **Per-Card Copy Button (`.copy-food-btn`):** Copies formatted Nutrition Facts for the active gram basis to the clipboard with `Suite.ui.toast`.
- **Bugs Fixed / Contract Preservation:**
  - Placed the custom gram input outside `.basis` (inside `.basis-row`) so `.basis button:not(:first-child)` in `tests/interactions/nutrition.mjs` continues to match only the USDA serving-size button when `servingSize` is present.
- **Tests Changed:** None required; existing `tests/interactions/nutrition.mjs` passes in full.
- **Verification:** `node verify-tool.mjs nutrition` — PASS (0 console errors, 0 page errors, 0 overflow at 390×844 & 1440×900).

---

### 6. `body` — Body Metrics Calculator (`tools/body.html`)
- **Design & UX Improvements:**
  - Migrated shell to `.tool-shell.wrap` and `.app-bar.topbar` with v5 card hierarchy, stat tiles, and monospace tabular numerals.
  - **Visual WHO BMI Spectrum Bar (`#bmiScale` + `#bmiPin`):** Added a 4-band visual spectrum bar (`<18.5` Underweight, `18.5–24.9` Healthy range, `25–29.9` Overweight, `30+` Obesity) with a live position marker pin.
  - **Daily Energy & Protein Reference Rows (`#energyRefVal`, `#proteinRefVal`):** Added mild energy deficit/surplus reference (`TDEE ± 300 kcal/day`) and daily protein intake reference (`1.2–1.6 g/kg body weight`) below the healthy-weight range.
  - **Copy Summary (`#copyBtn`):** Copies BMI, WHO category, healthy weight range, BMR, TDEE, protein reference, and all 5 heart-rate training zones to the clipboard with `Suite.ui.toast`.
- **Bugs Fixed / Contract Preservation:**
  - Preserved exact 4-column `<td>` structure in `#zoneBody` and ensured every `<input>` and `<select>` has an explicit `<label for>` or `aria-label`.
- **Tests Changed:** None required; existing `tests/interactions/body.mjs` passes in full.
- **Verification:** `node verify-tool.mjs body` — PASS (0 console errors, 0 page errors, 0 overflow at 390×844 & 1440×900).

---

### 7. `healthlog` — Personal Health Log (`tools/healthlog.html`)
- **Design & UX Improvements:**
  - Migrated shell to `.tool-shell.wrap` and `.app-bar.topbar` with v5 cards, trend tiles, and segmented filter pills.
  - **Quick `"Now"` Timestamp Button (`#nowBtn`):** Added a one-click `"Now"` action in the Date & time field header to reset `#fWhen` to the current local minute.
  - **Pulse Pressure & MAP in Live BP Preview (`#bpPreview`):** Augmented the live 2017 ACC/AHA blood-pressure category preview with calculated Pulse Pressure (`PP = Sys − Dia`) and Mean Arterial Pressure (`MAP = Dia + (Sys − Dia)/3`).
  - **`Enter` Key Submission:** Pressing `Enter` in any numeric measurement input (`#fSys`, `#fDia`, `#fPulse`, `#fWeight`, `#fSleep`) submits the entry directly.
  - **Copy Clinician Summary (`#copySummaryBtn`):** Copies a structured summary of latest readings, 7-day averages, and up to 10 recent entries to the clipboard with `Suite.ui.toast`.
- **Bugs Fixed / Contract Preservation:**
  - Preserved RFC-4180 CSV export columns, two-step soft-confirm delete, `lb`/`kg` unit conversion, and `suite.healthlog.v1` persistence schema.
- **Tests Changed:** None required; existing `tests/interactions/healthlog.mjs` passes in full.
- **Verification:** `node verify-tool.mjs healthlog` — PASS (0 console errors, 0 page errors, 0 overflow at 390×844 & 1440×900).

---

## Visual Verification Evidence (`tests/evidence/v5-batch-health/`)

All 14 screenshots (desktop `1440×900` light + phone `390×844` dark) were captured from built `dist/<id>.html` artifacts and visually inspected:
- `emergency-desktop-light.png` & `emergency-phone-dark.png` — `scrollWidth/clientWidth`: `1440/1440` desktop, `390/390` phone
- `illness-desktop-light.png` & `illness-phone-dark.png` — `scrollWidth/clientWidth`: `1440/1440` desktop, `390/390` phone
- `medicine-desktop-light.png` & `medicine-phone-dark.png` — `scrollWidth/clientWidth`: `1440/1440` desktop, `390/390` phone
- `foodrecalls-desktop-light.png` & `foodrecalls-phone-dark.png` — `scrollWidth/clientWidth`: `1440/1440` desktop, `390/390` phone
- `nutrition-desktop-light.png` & `nutrition-phone-dark.png` — `scrollWidth/clientWidth`: `1440/1440` desktop, `390/390` phone
- `body-desktop-light.png` & `body-phone-dark.png` — `scrollWidth/clientWidth`: `1440/1440` desktop, `390/390` phone
- `healthlog-desktop-light.png` & `healthlog-phone-dark.png` — `scrollWidth/clientWidth`: `1440/1440` desktop, `390/390` phone

---

## Known Issues & Manifest Change Requests

- **Known Issues:** None. All 7 tools pass static gates, offline/online Playwright verification, and mobile/desktop visual checks with zero overflow.
- **Manifest Metadata Change Requests (`manifest/tools.json`):** No breaking metadata changes required. Optional blurb refinements for orchestrator consideration:
  - `emergency`: `"Printable family emergency card, 110 BPM CPR metronome with cycle counter, searchable first-aid reference, and persisted readiness checklists."`
  - `body`: `"BMI with visual WHO spectrum, Mifflin-St Jeor BMR/TDEE, daily energy/protein references, and Karvonen heart-rate training zones."`
  - `healthlog`: `"Log blood pressure (with 2017 ACC/AHA bands, PP, and MAP), weight, sleep, and notes with 7-day averages, sparklines, clinician summary copy, and CSV export."`
