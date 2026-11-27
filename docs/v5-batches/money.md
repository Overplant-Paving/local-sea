# Local Suite 5 — Batch Report: Money & Economy (`v5-batch-money`)

**Branch:** `v5-batch-money`  
**Worktree:** `/home/intelligence-zero/work/ls5-wt/money`  
**Tools Migrated (9):** `loan`, `yields`, `currency`, `gas`, `markets`, `jobs`, `inflation`, `savings`, `budget`  
**Design System:** `DESIGN-V5.md` & `docs/V5-TOOL-MIGRATION-GUIDE.md`

---

## Executive Summary

All 9 Money & Economy tools have been migrated to the Local Suite 5 (`v5.0.0`) design system and verified across desktop (`1440×900`, light) and phone (`390×844`, dark) viewports:

- **v5 Chrome & Layout:** All 9 tools adopt `.tool-shell`, `.app-bar.topbar`, `.app-bar-top`, `.app-bar-title`, `.app-bar-actions`, `.app-bar-meta`, and `.tool-footer` with warm editorial surfaces (`--bg`, `--surface`, `--surface-2`, `--surface-3`), `--radius-*` tokens, `--shadow-xs`/`--shadow-sm` elevation, and tabular numerals (`font-variant-numeric: tabular-nums`) on all monetary amounts, rates, percentages, dates, and tables.
- **Responsive Mobile Ergonomics:** Text action buttons are placed in `.app-bar-meta` while keeping `.icon-btn` controls in `.app-bar-actions` so that mobile `<h1>` titles never truncate at `390px` width and zero horizontal overflow occurs (`scrollWidth <= clientWidth` across all 9 tools at both `390×844` and `1440×900`).
- **Build & Verification:**
  - `python3 build.py && python3 build.py --check` — **13/13 fatal gates passed, 0 warnings**
  - `node tests/smoke.mjs` — **108/108 passed**
  - `node tests/verify-tool.mjs <id>` — **9/9 passed** (0 console errors, 0 page errors, 0 horizontal overflow, all interaction assertions green)
  - Visual evidence captured and inspected in `tests/evidence/v5-batch-money/<id>-desktop-light.png` and `<id>-phone-dark.png` (18 PNGs).

---

## Per-Tool Summary

### 1. `loan` — Mortgage & Loan Workbench ([tools/loan.html](../../tools/loan.html))
- **Improvements Made:**
  - Migrated to `.tool-shell`, `.app-bar.topbar` with back-chip, subtitle, `.app-bar-meta` status pill, and `.tool-footer`.
  - Added a **Principal vs. Interest visual breakdown bar** (`#piSplit`) inside the Payment & Schedule tab showing exact percentage shares of total loan payments alongside color-coded legend pills.
  - Added a **Schedule View toggle** (`#schedModeBtn`: `Annual summary` ↔ `Show all months`) and a **Copy summary** action (`#copySummaryBtn`) with `Suite.ui.toast` feedback.
  - Added a **Use current loan from Tab 1** button (`#syncRefiBtn`) in the Refinance Comparison tab so users can populate their remaining balance and current rate with one click and receive toast confirmation.
  - Enhanced tab keyboard accessibility (`aria-pressed` sync plus `ArrowLeft`/`ArrowRight` navigation across `.tab` buttons).
- **Bugs Fixed:**
  - Fixed a state persistence bug where editing inputs in Tab 2 (`renderExtra()`) or Tab 3 (`renderRefi()`) did not invoke `save()` to `suite.loan.v1`, causing extra-payment and refinance inputs to be lost on reload unless Tab 1 was subsequently edited.
- **Tests Changed:** None (`tests/interactions/loan.mjs` passed without modification).
- **Verification Results:**
  - `verify-tool.mjs loan`: Passed (light/dark, desktop `1440×900`, mobile `390×844`, `overflow=false`).
  - Visual inspection: [loan-desktop-light.png](../../tests/evidence/v5-batch-money/loan-desktop-light.png), [loan-phone-dark.png](../../tests/evidence/v5-batch-money/loan-phone-dark.png).
- **Known Issues / Manifest Requests:** None.

---

### 2. `yields` — Treasury Yields & Savings ([tools/yields.html](../../tools/yields.html))
- **Improvements Made:**
  - Migrated to `.tool-shell`, `.app-bar.topbar`, `.app-bar-meta` status and refresh controls, and `.tool-footer`.
  - Expanded the headline yield strip from 2 cards to 4 cards by adding **13-Week T-Bill** (`#y13w`, `#y13wDate`) and **10-Year Treasury Note** (`#y10y`, `#y10yDate`) alongside the existing **4-Week T-Bill** (`#y4w`) and **1-Year T-Bill** (`#y1y`).
  - Added an interactive **"Should I Move My Cash? — 1-Year Interest Comparison"** calculator (`#calcAmt`, `#calcBankApy`, `#calcOut`) that computes 1-year interest earned at the user's current bank APY versus the 4-Week T-Bill and 1-Year T-Bill, highlighting the exact dollar pickup (`+$X vs. your bank`).
  - Added security-type filter pills (`All terms`, `Bills`, `Notes`, `Bonds`, `TIPS & FRN`) and a **Copy table** button (`#copyTermsBtn`) with `Suite.ui.toast` confirmation above `#termsTable`.
  - Added a manual **↻ Refresh yields** button (`#refreshBtn`) with `Suite.ui.toast` feedback.
- **Bugs Fixed:**
  - Hardened live Treasury API fetch fallback so that if a live snapshot lacks a specific term, the calculator and headline strip gracefully fall back to the most recent available or bundled snapshot rate without displaying `NaN%`.
- **Tests Changed:** None (`tests/interactions/yields.mjs` passed without modification).
- **Verification Results:**
  - `verify-tool.mjs yields`: Passed (light/dark, desktop `1440×900`, mobile `390×844`, `overflow=false`).
  - Visual inspection: [yields-desktop-light.png](../../tests/evidence/v5-batch-money/yields-desktop-light.png), [yields-phone-dark.png](../../tests/evidence/v5-batch-money/yields-phone-dark.png).
- **Known Issues / Manifest Requests:** None.

---

### 3. `currency` — Exchange Rate Board ([tools/currency.html](../../tools/currency.html))
- **Improvements Made:**
  - Migrated to `.tool-shell`, `.app-bar.topbar`, `.app-bar-meta`, and `.tool-footer`.
  - Enhanced the currency converter card with **inverse unit rate readout** (`1 TO = X FROM` alongside `1 FROM = Y TO`), **quick-amount preset chips** (`100`, `500`, `1,000`, `5,000`), and a **Copy result** button (`#copyConvBtn`) with `Suite.ui.toast` confirmation.
  - Added a **30-Day Range & Average summary strip** (`#trendStats`: 30-Day Low, 30-Day High, 30-Day Average, and Latest Rate) above `#trendSvg`, plus min/max guide lines and endpoint dot on the 30-day SVG trend chart.
  - Added a **↻ Refresh** button (`#refreshBtn`) with toast notification and interactive row-click hints on `#ratesTable`.
- **Bugs Fixed:**
  - Fixed converter sub-label calculation when converting identical currencies (`from === to`) so both unit rates cleanly report `1.0000`.
- **Tests Changed:** None (`tests/interactions/currency.mjs` passed without modification).
- **Verification Results:**
  - `verify-tool.mjs currency`: Passed (light/dark, desktop `1440×900`, mobile `390×844`, `overflow=false`).
  - Visual inspection: [currency-desktop-light.png](../../tests/evidence/v5-batch-money/currency-desktop-light.png), [currency-phone-dark.png](../../tests/evidence/v5-batch-money/currency-phone-dark.png).
- **Known Issues / Manifest Requests:** None.

---

### 4. `gas` — Gas Price Tracker ([tools/gas.html](../../tools/gas.html))
- **Improvements Made:**
  - Migrated to `.tool-shell`, `.app-bar.topbar`, `.app-bar-meta`, and `.tool-footer`.
  - Added **52-week low–high price range** (`52-wk range: $X – $Y`) and a **Fill-Up Cost Estimator strip** (`12-gal compact`, `15-gal sedan`, `20-gal truck`) inside each grade card (`Regular`, `Midgrade`, `Premium`, `Diesel`) in `#cards`.
  - Made all 6 regional comparison cards in `#compare` interactive (`role="button"`, keyboard accessible, `.active` highlight) so clicking any region immediately switches `#region` and updates the grade cards and 52-week trend chart.
  - Added a **Copy summary** button (`#copyGasBtn` with `Suite.ui.toast`), a **Change key** button (`#changeKeyBtn`) to reopen the EIA API key setup card at any time, and a direct link to `settings.html#keysCard`.
- **Bugs Fixed:**
  - Prevented duplicate EIA network fetches when switching regions if live data for a newly selected region has not yet been fetched, falling back cleanly to the embedded 2026 EIA snapshot when no key is configured.
- **Tests Changed:** None (`tests/interactions/gas.mjs` passed without modification).
- **Verification Results:**
  - `verify-tool.mjs gas`: Passed (light/dark, desktop `1440×900`, mobile `390×844`, `overflow=false`).
  - Visual inspection: [gas-desktop-light.png](../../tests/evidence/v5-batch-money/gas-desktop-light.png), [gas-phone-dark.png](../../tests/evidence/v5-batch-money/gas-phone-dark.png).
- **Known Issues / Manifest Requests:** None.

---

### 5. `markets` — Market Snapshot ([tools/markets.html](../../tools/markets.html))
- **Improvements Made:**
  - Migrated to `.tool-shell`, `.app-bar.topbar`, `.app-bar-meta`, and `.tool-footer`.
  - Added **intraday Low–High range** (`Day $Low – $High`) to stock watchlist tiles when Finnhub quote fields (`l`, `h`) or snapshot ranges are available.
  - Added **Quick-Add ETF/Benchmark chips** (`+ SPY`, `+ QQQ`, `+ DIA`, `+ IWM`, `+ VTI`, `+ GLD`, `+ TLT`) and a **Reset defaults** button (`#resetTickersBtn`) with `Suite.ui.toast` feedback.
  - Added **↻ Refresh quotes** (`#refreshBtn`) and **Copy snapshot** (`#copySnapshotBtn`) buttons in `.app-bar-meta`, plus a direct link to `settings.html#keysCard`.
- **Bugs Fixed:**
  - Improved ticker validation and deduplication when adding symbols via input or quick-add chips, notifying the user via `Suite.ui.toast` when a ticker is already on the watchlist.
- **Tests Changed:** None (`tests/interactions/markets.mjs` passed without modification).
- **Verification Results:**
  - `verify-tool.mjs markets`: Passed (light/dark, desktop `1440×900`, mobile `390×844`, `overflow=false`).
  - Visual inspection: [markets-desktop-light.png](../../tests/evidence/v5-batch-money/markets-desktop-light.png), [markets-phone-dark.png](../../tests/evidence/v5-batch-money/markets-phone-dark.png).
- **Known Issues / Manifest Requests:** None.

---

### 6. `jobs` — Jobs & Unemployment Snapshot ([tools/jobs.html](../../tools/jobs.html))
- **Improvements Made:**
  - Preserved the `@suite:bls` script marker verbatim for `scripts/refresh-bls-snapshots.mjs`.
  - Migrated to `.tool-shell`, `.app-bar.topbar`, `.app-bar-meta`, and `.tool-footer`.
  - Added a **4-Metric Multi-Year Context Strip** (`#summaryStrip`) computing **4-Year Low Unemployment**, **4-Year High Unemployment**, **12-Month Total Payrolls Added**, and **12-Month Average Monthly Gain** directly from the active series.
  - Added a collapsible **Recent 12 Months — Monthly Labor Table** (`#jobsTable`, `#toggleTableBtn`) showing exact monthly Unemployment Rate, Total Nonfarm Payrolls, and Monthly Payroll Change, plus a **Copy 12-mo table** button (`#copyJobsBtn`) with `Suite.ui.toast`.
  - Linked `settings.html#relayCard` in the optional live override card.
- **Bugs Fixed:**
  - Handled live BLS API overrides where `UNRATE` and `CES0000000001` have different month counts by aligning on shared `period` keys before rendering the 12-month table.
- **Tests Changed:** None (`tests/interactions/jobs.mjs` passed without modification).
- **Verification Results:**
  - `verify-tool.mjs jobs`: Passed (light/dark, desktop `1440×900`, mobile `390×844`, `overflow=false`).
  - Visual inspection: [jobs-desktop-light.png](../../tests/evidence/v5-batch-money/jobs-desktop-light.png), [jobs-phone-dark.png](../../tests/evidence/v5-batch-money/jobs-phone-dark.png).
- **Known Issues / Manifest Requests:** None.

---

### 7. `inflation` — Cost-of-Living Tracker (CPI) ([tools/inflation.html](../../tools/inflation.html))
- **Improvements Made:**
  - Preserved the `@suite:bls` script marker verbatim for `scripts/refresh-bls-snapshots.mjs`.
  - Migrated to `.tool-shell`, `.app-bar.topbar`, `.app-bar-meta`, and `.tool-footer`.
  - Added an interactive **Purchasing Power & Cumulative Inflation Calculator** (`#cpiAmt`, `#cpiFrom`, `#cpiTo`, `#cpiCat`, `#cpiCalcOut`) that calculates equivalent dollar purchasing power, cumulative percentage change, annualized inflation rate, and index values between any two months in the embedded dataset across all 5 CPI series (`All Items`, `Core`, `Food`, `Energy`, `Shelter`).
  - Expanded `#series` in the live override panel to cover all 5 CPI series (`headline`, `core`, `food`, `energy`, `shelter`) and added a **Copy summary** button (`#copyCpiBtn`) with `Suite.ui.toast`.
  - Linked `settings.html#relayCard` in the optional live override card.
- **Bugs Fixed:**
  - Preserved user-selected start/end months in the purchasing power calculator when switching CPI categories unless the selection was uninitialized.
- **Tests Changed:** None (`tests/interactions/inflation.mjs` passed without modification).
- **Verification Results:**
  - `verify-tool.mjs inflation`: Passed (light/dark, desktop `1440×900`, mobile `390×844`, `overflow=false`).
  - Visual inspection: [inflation-desktop-light.png](../../tests/evidence/v5-batch-money/inflation-desktop-light.png), [inflation-phone-dark.png](../../tests/evidence/v5-batch-money/inflation-phone-dark.png).
- **Known Issues / Manifest Requests:** None.

---

### 8. `savings` — Savings & Compound Interest Planner ([tools/savings.html](../../tools/savings.html))
- **Improvements Made:**
  - Migrated to `.tool-shell`, `.app-bar.topbar`, `.app-bar-meta`, and `.tool-footer`.
  - Added a **Principal Contributed vs. Compound Growth stacked visual bar** (`#growthSplit`) showing exact percentage shares of final balance from starting deposit, monthly contributions, and compound interest earned.
  - Upgraded the **Savings Goal callout** (`#goalBanner`): when a target balance is not yet reached within the selected time horizon, the planner solves the exact compound annuity equation for the required monthly contribution and renders a one-click **"Set monthly contribution to $X"** button (`#applyReqBtn`) with `Suite.ui.toast` confirmation.
  - Added **Copy summary** (`#copySummaryBtn`) and **Export CSV** (`#csvBtn`) buttons above the year-by-year schedule.
- **Bugs Fixed:**
  - Handled the `0%` APY edge case when computing the required monthly contribution for a target savings goal without dividing by zero.
- **Tests Changed:** None (`tests/interactions/savings.mjs` passed without modification).
- **Verification Results:**
  - `verify-tool.mjs savings`: Passed (light/dark, desktop `1440×900`, mobile `390×844`, `overflow=false`).
  - Visual inspection: [savings-desktop-light.png](../../tests/evidence/v5-batch-money/savings-desktop-light.png), [savings-phone-dark.png](../../tests/evidence/v5-batch-money/savings-phone-dark.png).
- **Known Issues / Manifest Requests:** None.

---

### 9. `budget` — Household Budget Planner ([tools/budget.html](../../tools/budget.html))
- **Improvements Made:**
  - Migrated to `.tool-shell`, `.app-bar.topbar`, `.app-bar-meta`, and `.tool-footer`.
  - Added a 4-card **Annualized Projection Strip** (`#annualSummary`) displaying **Annual Income (12 mo)**, **Annual Planned (12 mo)**, **Annual Savings & Debt**, and **Savings & Debt Rate (% of income)**.
  - Added **Export CSV** (`#csvBudgetBtn`) and **Copy summary** (`#copyBudgetBtn`) actions in `.app-bar-meta` with `Suite.ui.toast` confirmation.
  - Added `Suite.ui.toast` feedback when applying the `50 / 30 / 20` preset or resetting to default sample values.
- **Bugs Fixed:** None.
- **Tests Changed:** None (`tests/interactions/budget.mjs` passed without modification).
- **Verification Results:**
  - `verify-tool.mjs budget`: Passed (light/dark, desktop `1440×900`, mobile `390×844`, `overflow=false`).
  - Visual inspection: [budget-desktop-light.png](../../tests/evidence/v5-batch-money/budget-desktop-light.png), [budget-phone-dark.png](../../tests/evidence/v5-batch-money/budget-phone-dark.png).
- **Known Issues / Manifest Requests:** None.
