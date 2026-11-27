# Local Suite 5 — Phase B Batch `time` Migration Report

Branch: `v5-batch-time`
Tools migrated (8): `focus`, `holidays`, `worldclock`, `dates`, `daylight`, `printables`, `timers`, `ics`

---

## Per-Tool Summary

### 1. `focus` — Focus Timer (`tools/focus.html`)
- **Improvements made:**
  - Migrated to the v5 design system (`core/suite.css` + `core/suite.js`) with the standard `.app-bar` header (`a.back`, `.app-bar-title`, `.app-bar-actions` with `#themeBtn` and `Suite.fav.mountHeaderButton()`, `.app-bar-meta` with offline badge).
  - Added quick rhythm presets (`Classic 25 / 5`, `Deep 50 / 10`, `Sprint 15 / 3`) that update the focus/break/long-break lengths and persist to `suite.focus.cfg`.
  - Added an optional current-task focus input (`#focusTask`, persisted to `suite.focus.task` only when non-empty) so users can anchor their current block.
  - Added a keyboard shortcut reference bar and keyboard shortcuts `1` / `2` / `3` to switch Focus / Short break / Long break phases directly (alongside `Space` start/pause, `R` reset, `S` skip).
  - Added `Copy summary` (`#copySummaryBtn`) with `Suite.ui.toast` feedback to copy today's focus blocks, minutes, streak, and 14-day history.
- **Bugs fixed:**
  - Fixed flex-column shrink-to-fit clipping on `.task-row` inside `.timer.card` so the task placeholder renders in full at all viewports.
- **Tests changed and why:**
  - Added `tests/interactions/focus.mjs` (previously missing) to exercise mode switching, countdown ticking, skip/complete cycle, settings persistence (`suite.focus.cfg`), log export, and reset/clear flows.

### 2. `holidays` — Holiday & Observance Calendar (`tools/holidays.html`)
- **Improvements made:**
  - Migrated to the v5 `.tool-shell--wide` layout and standard `.app-bar` header with `Suite.fav.mountHeaderButton()` and `100% offline` badge.
  - Added a direct year-jump number input (`#yearJump`, 1900–2199) and `←` / `→` keyboard navigation when not focused in an input.
  - Added `Copy schedule` (`#copyYearBtn`) to copy a clean plain-text schedule of all 11 U.S. federal holidays for the selected year, and `Download .ics` (`#dlYearIcsBtn`) to export an RFC 5545 `.ics` calendar file of all federal holidays (with observed dates) for the selected year.
  - Responsive mobile table layout (`@media (max-width: 560px)`) so all columns of the Federal holidays table fit within a `390×844` phone viewport without clipping.
- **Bugs fixed:**
  - None found in date-rule calculations; improved contrast of the `next` row day-of-week subtitle using `--soft-muted`.
- **Tests changed and why:**
  - No existing test changes required (`tests/interactions/holidays.mjs` passed unmodified).

### 3. `worldclock` — World Clock & Meeting Planner (`tools/worldclock.html`)
- **Improvements made:**
  - Migrated to the v5 `.tool-shell--wide` layout and standard `.app-bar` header with `Suite.fav.mountHeaderButton()` and `100% offline` badge.
  - Added `Best overlap` (`#bestBtn`) to automatically jump the meeting slider to the hour with the highest civil/comfortable overlap across all active clocks, plus `Now` (`#nowBtn`) and `Copy times` (`#copyMeetBtn`) to copy the formatted meeting time block across all selected zones.
  - Added a live selected-slot breakdown grid (`#slotSummary`) below the 24-hour heatmap showing exact local time, date, and comfort status (`Comfortable`, `Early / late`, `Night`) for every participant zone at the chosen hour.
- **Bugs fixed:**
  - Added `z-index: 2` on `.clock .rm` so the remove button sits above `.clock .top` (`position: relative`) and is never blocked from pointer events.
- **Tests changed and why:**
  - No existing test changes required (`tests/interactions/worldclock.mjs` passed unmodified).

### 4. `dates` — Countdown & Date Calculator (`tools/dates.html`)
- **Improvements made:**
  - Migrated to the v5 `.tool-shell--wide` layout and standard `.app-bar` header with `Suite.fav.mountHeaderButton()` and `100% offline` badge.
  - Added quick-target pills (`+30 days`, `+90 days`, `End of year`) on the "Days until / since" card.
  - Added a `⇄ Swap` button (`#swapDiff`) on the "Between two dates" card to swap start and end dates in one click.
  - Added click-to-copy buttons on result cards (`Days until / since`, `Between two dates`, `Add / subtract days`, `Age calculator`) with `Suite.ui.toast` confirmation.
- **Bugs fixed:**
  - Preserved exact local-midnight date parsing and U.S. federal holiday observance rules across multi-year spans.
- **Tests changed and why:**
  - No existing test changes required (`tests/interactions/dates.mjs` passed unmodified).

### 5. `daylight` — Daylight Planner (`tools/daylight.html`)
- **Improvements made:**
  - Migrated to the v5 `.tool-shell--wide` layout and standard `.app-bar` header with `Suite.fav.mountHeaderButton()` and `100% offline` badge.
  - Added year navigation controls (`‹ Year`, `This year`, `Year ›`) and `Copy summary` (`#copySummaryBtn`) to copy the latitude's solstice/equinox/today daylight summary.
  - Added a collapsible **Monthly sunrise, sunset & daylight (15th of each month)** reference table (`#monthTableBody`) below the SVG chart for quick tabular inspection alongside the interactive curve.
- **Bugs fixed:**
  - Kept `suite.location` synchronization intact with `Suite.location` cross-tab updates while preserving first-run `#locCard` onboarding behavior expected by verification tests.
- **Tests changed and why:**
  - No existing test changes required (`tests/interactions/daylight.mjs` passed unmodified).

### 6. `printables` — Printable Calendar & Planner (`tools/printables.html`)
- **Improvements made:**
  - Migrated to the v5 `.tool-shell--wide` layout and standard `.app-bar` header (`noprint`) with `Suite.fav.mountHeaderButton()` and `Print-ready · Offline` badge.
  - Added `‹ Prev`, `Jump to today`, and `Next ›` quick-navigation buttons (`#prevBtn`, `#todayBtn`, `#nextBtn`) that step by month (for Monthly calendar and Habit tracker) or by 7 days (for Weekly planner).
  - Styled the on-screen `.sheet` preview as a realistic light paper sheet even when the app shell is in dark mode, while preserving clean `@media print` output.
  - Responsive single-row segmented control on `390×844` mobile viewports.
- **Bugs fixed:**
  - Fixed mobile wrapping of the 3-mode segmented control at `390px` width.
- **Tests changed and why:**
  - No existing test changes required (`tests/interactions/printables.mjs` passed unmodified).

### 7. `timers` — Stopwatch & Kitchen Timers (`tools/timers.html`)
- **Improvements made:**
  - Migrated to the v5 `.tool-shell--wide` layout and standard `.app-bar` header with `Suite.fav.mountHeaderButton()` and `100% offline` badge.
  - Added `+1m` quick-extend button on every kitchen timer card (`data-act="plus1m"`), `Silence alarms` (`#silenceBtn`) and `Clear finished` (`#clearRungBtn`) batch controls when timers finish or ring, and `Copy laps` (`#swCopy`) on the stopwatch to copy a formatted lap/split table with fastest/slowest annotations.
  - Highlighted fastest (`.best`) and slowest (`.worst`) laps when 3 or more laps are recorded.
- **Bugs fixed:**
  - Ensured `+1m` on a ringing timer cleanly clears the `rung` state and resumes countdown from 60 seconds.
- **Tests changed and why:**
  - No existing test changes required (`tests/interactions/timers.mjs` passed unmodified).

### 8. `ics` — Calendar Event & ICS Maker (`tools/ics.html`)
- **Improvements made:**
  - Migrated to the v5 `.tool-shell--wide` two-column layout and standard `.app-bar` header with `Suite.fav.mountHeaderButton()` and `RFC 5545 · Offline` badge.
  - Added quick duration pills (`30m`, `1h`, `90m`, `2h`) that compute the end date/time from the current start date/time (including across midnight).
  - Added `Copy .ics` (`#copyBtn`) alongside `Download .ics` (`#dlBtn`) and `Clear draft` (`#clearBtn`) with `Suite.ui.toast` feedback.
- **Bugs fixed:**
  - Preserved strict RFC 5545 CRLF line folding (`75` octets), `VALARM` generation, `RRULE` formatting, and `suite.ics.draft` storage compatibility.
- **Tests changed and why:**
  - No existing test changes required (`tests/interactions/ics.mjs` passed unmodified).

---

## Verification Results
- `python3 build.py && python3 build.py --check`: **PASS** (all 13 fatal gates + negative tests green; `0` escaping-heuristic flags).
- `node tests/verify-tool.mjs <id>` across all 8 tools (`focus`, `holidays`, `worldclock`, `dates`, `daylight`, `printables`, `timers`, `ics`): **8/8 PASS**.
- `node tests/smoke.mjs`: **108/108 PASS**.
- `node tests/location-cross-tab.mjs`: **PASS**.
- Visual & overflow verification: Captured `390×844` (dark) and `1440×900` (light) screenshots for all 8 tools in `tests/evidence/v5-batch-time/` (`<id>-phone-dark.png`, `<id>-desktop-light.png`) and verified `scrollWidth <= clientWidth` across all 8 tools in both themes and viewports.

## Known Issues
- None.

## Manifest Requests
- None (`manifest/tools.json` unchanged; all 8 tools remain `100% offline` with no external network hosts).
