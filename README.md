# Local Sea

This is **Local Sea** (**v1.3.0**), a Seapunk × 90's Maximalist Retrofuturist single-file command-center suite built on the verified zero-framework architecture. **Local Sea v1.3.0** contains **158 manifest tools & curated offline guides** across **14 task-oriented categories** (with an Option C `📖 Guides & Resources` filter covering **10 built-in offline guides** & Resource Atlas), a redesigned Seapunk 90's Bento OS Hub (`index.html`) with `Ctrl+K` Command Palette, and a bundled Arcade game (**160 distributable HTML files**, **164 PWA precached entries**), powered by [DESIGN-LOCAL-SEA.md](DESIGN-LOCAL-SEA.md) (Abyssal Seapunk dark default, Sunlit Reef 99 light mode, and Calm / Emergency High-Contrast Mode).

Current release: **Local Sea v1.3.0** (2026-11-28). Wave 3 ("Specialist Workbenches & Craft") expansion on top of Local Sea v1.2.0:
- **6 Science, Outdoors & Travel Tools:** Local Biodiversity & Species Explorer (`biodiversity.html` — keyless GBIF Backbone Taxonomy + bounded nearby wildlife sightings + offline Field Life List), Solar System Orrery & Planetary Lab (`solarsystem.html`), Chemistry & Stoichiometry Workbench (`chemistry.html`), Solar Compass & Field Navigation Desk (`compass.html`), Backpacking & Gear Pack Weight Ledger (`packweight.html`), and EV Charging & Road-Trip Cost Planner (`evtrip.html`).
- **6 Math, Craft, Comms & Productivity Workbenches:** Quick Stats, Regression & A/B Test Lab (`stats.html`), Morse Code & CW Signal Trainer (`morse.html` — WebAudio keyer + true offline 16-bit PCM `.WAV` export), Sourdough & Baker's Percentage Workbench (`sourdough.html`), ASCII / Unicode Box Diagram Studio (`diagram.html`), Local Kanban Board (`kanban.html`), and Project Time Tracker & Billing Sheet (`timelog.html`).
- **8 Dev Utilities, Media & Calm Toys:** Cron Expression & Epoch Workbench (`cron.html`), SVG Optimizer, Color Swapper & PNG Exporter (`svgstudio.html`), Offline Audio Trimmer, Normalizer & `.WAV` Exporter (`audiotrim.html`), JWT, X.509 PEM & URL Inspector (`jwt.html` — zero-storage WebCrypto HS256 + pure-JS ASN.1 DER), IPv4/IPv6 Subnet & Port Workbench (`subnet.html`), JSON Semantic Diff & Schema Generator (`diffmerge.html`), Barcode & Printable Inventory Label Generator (`barcode.html`), and Cellular Automata Sandbox (`life.html` — paused on load, Calm-Mode-safe).
- **3 Existing Tool Upgrades:** Weather Station (`weather.html` — multi-location cached glance strip with zero extra fetches), Recipe Box (`recipes.html` — 7-day weekly meal planner with 1-click Grocery List push to `checklists.html`), and Notepad That Stays (`notes.html` — sidebar search, `#tag` filter chips, pinned notes, and clickable `[[Wiki-Links]]`).
Release evidence: `tests/evidence/local-sea-v1.3/` and `tests/evidence/v1.3-feasibility/`.

Previous release: **Local Sea v1.2.0** (2026-11-28). Wave 2 ("Civic, Science, Finance & Audio") expansion on top of Local Sea v1.1.0:
- **2 Curated Offline Guides (`resource`):** Home, Auto & Laundry Care Guide (`homeguide.html` — seasonal checklists with 1-click Checklists transfer, tire DOT age decoder, stain matrix, 12 SVG ISO laundry symbols) and Consumer Rights & Paperwork Playbook (`civicrights.html` — 5-bureau credit freeze tracker, medical/airline/tenant/chargeback playbooks, 4 printable letter builders).
- **4 Offline Finance & Health Tools:** Net Worth & Emergency Runway (`networth.html` — feeds Hub `RUNWAY` ticker), 2026 Paycheck & 1099 Tax Estimator (`taxest.html`), Recurring Bill & Subscription Audit (`subscriptions.html` — 1-click `+ .ics` export into `ics.html`), and Personal Medication & Symptom Log (`medschedule.html` — printable wallet med card).
- **2 Signature WebAudio Tools:** Chromatic Tuner & Pitch Pipe (`tuner.html` — live YIN mic tuner + 100% offline A4-calibrated reference pipe & scales) and Seapunk Wave Synth 99 (`synth99.html` — 16-step 5-track groovebox + true offline 16-bit PCM `.wav` render).
- **8 Keyless Live / Hybrid Science, Safety & Culture Tools:** Soil, Frost & Garden Planner (`soil.html`), Local Climate Normals & 2050 (`climate.html` — Open-Meteo CMIP6 `EC_Earth3P_HR`), Stargazing & Tonight's Planets (`stargaze.html` — offline Meeus ephemeris + sky radar + live cloud transparency), Global Natural Events (`hazards.html` — NASA EONET v3 world map), Local Water Quality & Watershed (`waterquality.html` — bounded WQP + EPA ECHO), Academic Paper Finder (`papers.html` — OpenAlex 250M+ works + APA/BibTeX), Household Chemical Safety & PubChem (`homechem.html` — offline Never-Mix/GHS/NFPA 704 + NIH PubChem), and Classic Books & Gutenberg Library (`gutenberg.html` — 30 offline classics + Internet Archive & Open Library).
- **2 Existing Tool Upgrades:** River & Streamflow Gauges (`rivers.html` — live NOAA NWPS flood-stage badges joined onto USGS OGC gauges + Hub `RIVERS` ticker) and Calendar Event & ICS Maker (`ics.html` — local RFC 5545 `.ics` Agenda Importer + URL hash seed support).
Release evidence: `tests/evidence/local-sea-v1.2/` and `tests/evidence/v1.2-feasibility/`.

Previous release: **Local Sea v1.1.0** (2026-11-27). Wave 1 expansion on top of Local Sea v1.0.0:
- **Core, Hub & Settings upgrades:** `Ctrl+K` / `Cmd+K` Command Palette with keyword search, URL-hash filter sync, Option C `📖 Guides & Resources` filter + `GUIDE` badges, cross-tool `Suite.summary` contract powering Hub ticker & Today Briefing, optional WebCrypto AES-256-GCM encrypted backup export/restore with dry-run preview, merge/replace, and undo rollback, storage quota & cache freshness controls, and global display preferences (`units`, `timeFormat`, `reducedData`).
- **5 Flagship & Curated Resource Hubs:** Today Briefing (`today.html`), Resource Atlas (`resources.html`), Offline Survival & Field Guide (`fieldguide.html`), Developer & Everyday Cheat Sheets (`cheatsheets.html`), and Kitchen Safety & Substitutions (`kitchenref.html`).
- **7 Offline Utility Tools:** Image-to-PDF Maker (`pdfkit.html`), Local Text & File Encryptor (`vault.html`), EXIF & Photo Metadata Inspector/Stripper (`exif.html`), Debt Payoff Planner (`debt.html`), Home & DIY Calculators (`diy.html`), Markdown Writer & Preview (`markdown.html`), and Offline Puzzle Pack (`puzzles.html` — Minesweeper, Lights Out, Nonograms, Sudoku).
- **4 Keyless Live-Data Tools:** VIN & Vehicle Safety (`vin.html` — NHTSA vPIC/Recalls/Complaints/NCAP), Food & Barcode Scanner (`foodscan.html` — Open Food Facts API v2), Solar & PV Planner (`solar.html` — offline clear-sky physics + Open-Meteo cloud irradiance), and Bank & Consumer Check (`consumercheck.html` — FDIC BankFind institutions/financials/locations/failures + offline coverage estimator + CFPB link-out).
- **5 Existing Tool Upgrades:** Data Workbench (`dataviewer.html` — column manager, dedupe, group-by aggregator, Markdown copy), Text Toolbox (`text.html` — Regex Lab tab), Airport Board (`airport.html` — live U.S. METARs via NWS), Emergency Quick-Reference (`emergency.html` — pet emergency toxins + compact wallet preview), and Image Toolbox (`image.html` — rotate/flip/crop + batch resize).
Release evidence: `tests/evidence/local-sea-v1.1/`.

Previous release: **Local Sea v1.0.0** (2026-11-26) — transformed Local Suite 5 (**v5.0.0**) into the Seapunk × 90's Maximalist Retrofuturist design system across 106 tools (`tests/evidence/local-sea-v1/`). All `suite.*` localStorage keys and functions remain backward compatible.

It retains **Optical Transfer Beta Test 1**, stable Optical Transfer, Optical Transfer Beta, Audio Transfer, and ChromaLink, and bundles **Mushroom Death Garden** for local, offline Arcade play.

Optical Transfer Beta Test 1 packages the selected H66-R2 faster QR carrier: V37/2,563-byte frames,
ECC L mask 4, 30 presentations/s, processor capture, calibrated fixed ROI, ZXing fast global
histogram, adaptive H40 residual recovery, and post-SHA lifecycle closure. See
[OPTICAL-TRANSFER-BETA-TEST-1.md](OPTICAL-TRANSFER-BETA-TEST-1.md).

**v4.3.3 adds ChromaLink** as the 104th manifest tool — phone-to-phone file transfer via 8-color
animated frames read by the camera, with RaptorQ fountain recovery and SHA-256-gated
reconstruction. See [CHROMALINK.md](CHROMALINK.md); the TypeScript/Vite source lives in
`chromalink/`, and `dist/chromalink.html` is generated. Its synthetic and browser gates are green
(82 Vitest tests, 58 built-page checks), but two-device physical over-air performance remains an
unverified beta claim until a documented hardware matrix exists.

Current release: **v5.0.0** (2026-10-20). A top-to-bottom redesign of Local Suite 4 v4.3.5: a
shared design system, a rebuilt hub with search, favorites, recents and grid/list views, 14
task-oriented categories, and every tool migrated to the new standard app bar, with practical
improvements to each one (see `docs/v5-batches/`). All v4 storage keys and functions are kept, so v4
data loads unchanged. Release evidence: `tests/evidence/v5.0.0-release/`. The previous release was
**v4.3.5** (2026-09-07), with evidence under `tests/evidence/v4.3.5-release/`.
ChromaLink implementation evidence remains under `tests/evidence/chromalink/`. Earlier release
evidence remains under `tests/evidence/v4.3.4-release/`, `tests/evidence/v4.3.3-release/`,
`tests/evidence/v4.3.2-release/`, `tests/evidence/v4.3.1-release/`, `tests/evidence/v4.3-release/`
(v4.3.0), `tests/evidence/v4.2-release/`, `tests/evidence/v4-release/` (v4.0.0), and
`tests/evidence/v3-release/` (v3.0.0).

**v4.1.0 was released and deployed on 2026-07-31.** It added **Flood Risk & Conditions**
(`flood.html`) as the 101st tool: one exact, explicitly confirmed U.S. point is screened against
FEMA's National Flood Hazard Layer, active NWS flood alerts, and nearby NOAA forecast gauges —
informational screening only, never a parcel or legal determination. Its deterministic and strict
live acceptance gates were green before deployment. Evidence: `tests/evidence/flood/` and
`tests/evidence/flood-feasibility/`.

**v4.2.0 added Optical Transfer** as the 102nd tool. Its sender works directly from `file://`; mobile
camera receive generally requires hosted HTTPS, and the installable PWA preserves that secure origin
for later offline use. See [OPTICAL-TRANSFER.md](OPTICAL-TRANSFER.md).

**v4.3.0 expands The Arcade** with Unicorn 42069er and Miner 42069er. All seven cards use exact
live Pages/source destinations, inlined locally stored art, truthful alternatives, keyboard-safe
external links, and deterministic file/hosted/mobile regression coverage.

**v4.3.1 hardens Optical Transfer** without changing its DCF2/LT wire format. It fixes desktop QR
distortion, stops hidden sender work, makes verification and mode-switch state deterministic,
rejects impossible QR tuning before streaming, refreshes live camera settings safely, bounds
equation buffers to 32 MiB, clarifies integrity versus authenticity, and respects reduced motion.

**v4.3.2 adds Audio Transfer** as the 103rd tool and introduces the **Beta Tools** hub category.
It transfers arbitrary binary files from speaker to microphone using bounded audible OFDM packets,
fountain-coded BPSK data, fail-closed CRC checks, and SHA-256-gated reconstruction. The payload has
no network or relay path; microphone capture requires a secure hosted/PWA context on mobile.
Software, generated-page, and deterministic digital-loopback gates pass; two-device physical
over-air compatibility, reliability, range, and goodput remain unverified beta claims.

**v4.3.3 adds ChromaLink** as the 104th tool, the second Beta Tools card. The sender animates
8-color N×N frames (60/100/140 grids) on its screen; the receiver decodes them through the
camera with RaptorQ (RFC 6330) fountain recovery, GF(256) Reed–Solomon frame protection,
fail-closed CRC checks, and SHA-256-gated reconstruction. Payload bytes never touch a network.
The installable PWA precaches 109 entries. As with Audio Transfer, the physical claim boundary is
explicit: synthetic and browser gates pass, but real two-phone over-air performance is unverified.

**v4.3.5 adds Optical Transfer Beta Test 1** as the 106th tool and fourth Beta Tools card. It
packages the selected H66-R2 carrier at 76,890 gross bytes/s without describing it as an
unconstrained maximum; larger production transfers remain bounded by presentation cadence, camera
capture/optics, decode yield/CPU, LT overhead, browser scheduling, and thermal state. The PWA
precaches 111 entries; stable Optical Transfer and existing Optical Transfer Beta are preserved
byte-for-byte.

**v4.3.4 adds Optical Transfer Beta** as the 105th tool and third Beta Tools card. It preserves
stable Optical Transfer source, built artifact, focused test, documentation, and DCF2/LT wire
format byte-for-byte while adding 90/120 FPS camera requests, delivered-setting reporting, and
serialized live constraints. The PWA precaches 110 entries; both stable and Beta focused gates run
before Pages deployment.

**To use the suite: open [`dist/index.html`](dist/index.html).** Everything in `dist/` is
built and self-contained — double-click any file there. The `tools/` folder holds the
*sources*, which don't link up until `python3 build.py` runs.

## What Local Suite is

A family of 106 **single-file HTML tools** — weather station, earthquake monitor, flight tracker,
calculator workbench, recipe box, periodic table, DNS lookup, arcade — plus a hub page that maps
them all, with favorites and recently-used quick access. The philosophy (unchanged in v4):

- **One `.html` file per tool.** No framework, no npm, no runtime dependencies. Copy it anywhere,
  double-click it, it works.
- **Free, open data — government sources first.** NOAA, USGS, NASA, BLS, FDA, Treasury. Keyless
  and CORS-open wherever possible.
- **No tracking, no ads, no accounts.** The only requests a tool makes are to its data source.
  Many tools make *zero* requests.
- **Pleasant and calm.** Readable typography, light/dark aware, graceful "data unavailable" states.
- **Remembers politely.** Preferences and named locations live in `localStorage` under the
  `suite.*` namespace — nowhere else.
- **Just works, easily shared.** The suite's defining goal: hand anyone the files (or a link) and every
  tool functions with zero setup — no accounts, no keys required for the core experience, no
  configuration steps.

## Sharing the suite

Two supported ways, both zero-setup for the recipient:

1. **Send the files.** `dist/` is self-contained — copy the folder (or a single tool's file) to a
   USB stick, a network share, an email attachment. Double-click and it works.
2. **Share a link.** Deploy `dist/` to any static host (GitHub Pages is the documented free path,
   set up in Phase 3). Recipients get the same suite at a URL, plus the installable PWA.

**Hosted v5:** <https://overplant-paving.github.io/local-suite-5/> (v4 remains at
<https://overplant-paving.github.io/local-suite-4/>, v3 at <https://overplant-paving.github.io/local-suite-3/>)

The 4 tools whose data sources block browser scripts stay simple: the two BLS tools (inflation,
jobs) show monthly numbers embedded at build time, and airport/custom-transit show a clean card
linking straight to the source's own website. Nothing needs setup, hosting, or accounts — see
[API-AND-RELAY.md](API-AND-RELAY.md) §4–5.

## Why the v2 architecture still matters

v1 (in `../Local Suite`) is a disciplined, high-quality build — but it was produced in one shot,
outside version control, with every shared piece copy-pasted per file. The audit that preceded
this plan found:

| | v1 | v2 |
|---|---|---|
| Version control | none — `.git` is an empty stub; git resolves to the **home directory** repo | real repo rooted here, v1 imported as a tag |
| Shared theme/chrome | byte-identical CSS block hand-copied into 55 files; ~60–90 duplicated lines × 70 files | `core/suite.css` + `core/suite.js`, inlined at build time |
| Hub (`index.html`) | hand-maintained 71-entry `TOOLS` array | generated from `manifest/tools.json` |
| Fetch/cache helpers | re-implemented per file (`getJSON` vs `fetchWithTimeout`) | one `Suite.fetchJSON()` with timeout + cache envelope |
| CORS-blocked tools (airport, jobs, inflation, transit-custom) | ship broken `.example` placeholder URLs | BLS numbers embedded at build; airport/transit link out to the source's own site |
| Offline story | zero-network tools + stale-cache fallback | same, **plus** installable PWA when served over http |
| Security hardening | no CSP, two inline handlers | build-generated per-file CSP with script hashes |
| Backup | per-tool export in 2 of 71 tools; focus.html can silently lose data | suite-wide backup/restore in a new `settings.html` |
| Accessibility | sparse ARIA (24/72 files) | checklist-driven sweep; shared chrome fixed once in core |

**The single-file contract is preserved**: every built tool in `dist/` is still one
self-contained, double-clickable HTML file. The only new tooling is one dependency-free
`build.py` (Python stdlib) that inlines the shared core into each tool.

## Target repo layout

```
Local Suite 4/
├── README.md · ROADMAP.md · ARCHITECTURE.md · MIGRATION.md
│   API-AND-RELAY.md · PWA.md · QUALITY.md · CATALOG.md   ← planning + reference docs
├── build.py                  # the entire toolchain, Python stdlib only
├── manifest/
│   └── tools.json            # single source of truth for every tool
├── core/
│   ├── suite.css             # theme + reset + shared chrome
│   ├── suite.js              # the Suite namespace (theme, fetch, store, esc, …)
│   └── icons/                # PWA icons
├── tools/                    # SOURCE: valid, runnable HTML files (edit these)
│   ├── index.html            # the hub
│   └── weather.html …
├── relay/
│   └── worker.js             # Cloudflare Worker template (opt-in)
├── dist/                     # BUILT: self-contained double-clickable files (committed)
└── tests/                    # smoke suite + gate fixtures + per-tool evidence (required to ship)
```

## Quickstart (once built)

```
# Use the suite: open dist/index.html — that's it. Double-click works.

# Develop: edit tools/*.html (they run as-is from file:// via relative core links)
python3 build.py            # inline core into dist/
python3 build.py --check    # validation gates (run before committing)
python3 build.py --serve    # local server → PWA mode at http://localhost:8000
python3 build.py --new foo  # scaffold a new tool + manifest entry
```

### Favorites and recently used (v4)

Every tool page grows a ☆ star next to its theme button, and the hub shows a ★ Favorites
section plus a 🕘 Recently used row (deduplicated, most-recent-first, bounded at 10, with a
clear button). Both live in `localStorage` (`suite.hub.favorites`, `suite.hub.recents`), stay in
sync across tabs, and ride along in Settings backup/restore like every other `suite.*` key.

### The Arcade (v4; expanded in v4.3.0 and v4.3.5)

`dist/arcade.html` is a launcher for eight browser games from this suite's own workshop. Mushroom
Death Garden is bundled locally for offline play; Bathhouse Brigade (desktop + mobile editions),
Chromatic Chains (desktop + mobile editions), the DOOM 1993 shareware episode in an emulator,
Unicorn 42069er: The Sprinkle Mines, and Miner 42069er link to live GitHub Pages deployments. The
external games' card art is copied from their repositories and inlined at build time (provenance:
`assets/arcade/PROVENANCE.md`).

### National Parks Explorer setup

`dist/parks.html` uses a free personal National Park Service API key. Save it under
**Settings → API keys → NPS**. The key stays in `suite.key.nps` in that browser and requests use the
safer `X-Api-Key` header rather than a URL query parameter.

The explorer groups every documented NPS resource into Overview, Alerts, Plan a visit, Explore,
Learn, Media, and Reference tabs. A lightweight park directory is cached for 30 days, while the
selected park's hours, contacts, weather guidance, and other details refresh on their own two-hour
identity and display the actual fetch/cache timestamp. Resource pages have Next/Previous controls
(including the Events API's separate page-number dialect), endpoint-specific facts, and visible
stale states. Road and boundary GeoJSON is rendered with a textual geometry/bounds equivalent;
large boundary geometry stays an explicit on-demand request and is not stored.

The NPS default allowance is 1,000 requests per rolling hour. Calls within a tab are queued so a
401/403 or 429 suppresses the remaining requests; 429 cooldown and exposed rate headers are shown
without discarding already successful/cached sections. The official Swagger inventory and a
conservative live-key probe both verified all 29 resources on July 30, 2026.

### Flight Tracker setup

`dist/flight.html` uses a personal Aviationstack API key. The provider's account form requires the
account owner to supply their own identity, credentials, and acceptance of third-party terms, so
Local Suite does not create that account or ship a shared key.

1. Follow **Create a key** on the Flight Tracker page.
2. Open **Settings → API keys** and save it under **Aviationstack**.
3. Return to Flight Tracker and search using the two-character public airline code, flight number,
   and service date (for example, `AA100`).

The key remains in local browser storage as `suite.key.aviationstack` unless the user deliberately
exports a Settings backup; do not commit or share it. The personal tier has a small request
allowance, so automatic refresh defaults to off and stops at a local 80-request monthly safety threshold.

## Doc map — read X when doing Y

| Document | Read it when… |
|---|---|
| [ROADMAP.md](ROADMAP.md) | deciding what to do next; tracking phase status |
| [ARCHITECTURE.md](ARCHITECTURE.md) | building `build.py`, `core/`, or the manifest; any design question (ADRs D1–D9) |
| [MIGRATION.md](MIGRATION.md) | porting a v1 tool — the recipe, the batch plan, and the 71-row burn-down table |
| [API-AND-RELAY.md](API-AND-RELAY.md) | anything network: source policy, keys, rate limits, CORS-blocked sources |
| [PWA.md](PWA.md) | the service worker / installable layer (Phase 3) |
| [QUALITY.md](QUALITY.md) | security, accessibility, testing, and the release checklist |
| `CATALOG.md` (carried from v1) | the human-readable per-tool endpoint narrative with CORS verification dates |

## Non-goals / preserve list

These are deliberate constraints. Every doc assumes them; don't relitigate casually.

1. **Design language stays.** Warm-paper light / dark-slate dark, teal accent, the exact CSS
   variable names and 3-layer theming (`color-scheme` / `prefers-color-scheme` / `data-theme`).
   `core/suite.css` is an *extraction*, not a redesign.
2. **localStorage conventions stay.** `suite.*` namespace, shared `suite.location`, `{t,v}` cache
   envelope, `suite.key.<name>`. v2 reads v1 data unchanged — user data survives the swap.
3. **Single-file outputs, forever.** Every `dist/*.html` is self-contained and double-clickable.
4. **Keyless-first API policy.** The ~40 keyless government/public sources and the good-citizen
   caching rules stay canonical.
5. **CATALOG.md keeps its role** — human prose + verification dates; the manifest is machine truth.
   The build cross-checks them; neither replaces the other.
6. **Justified large files are a feature.** The EFF wordlist embedded in password.html and the
   offline dictionaries make tools work with zero network. They stay inline.
7. **Tool simplicity.** Per-tool source is markup + layout + logic, readable top-to-bottom in one
   sitting. The only shared abstraction is the `Suite` namespace.
8. **No frameworks, no bundlers, no CI server.** One Python script is the whole toolchain — but
   the quality gates it enforces (static checks with negative tests, the Playwright smoke suite,
   per-tool verification evidence) are mandatory for shipping, not optional extras.

## Development model

**This project is developed by Claude** (Fable 5 or later) operating agentically in Claude Code,
with the user directing scope and reviewing outcomes. The plan is written for that developer:
phases carry dependency-ordered hard exit gates instead of time estimates, independent work fans
out to parallel subagents, and every claim of "done" is backed by archived evidence
(screenshots, live-fetch records, gate output) rather than assertion. See the standing rules at
the top of [ROADMAP.md](ROADMAP.md).
