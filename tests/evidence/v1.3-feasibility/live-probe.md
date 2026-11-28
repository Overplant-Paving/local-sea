# Local Sea v1.3.0 (Wave 3) — Live `file://` API Feasibility Probe

**Date:** 2026-11-28  
**Method:** Playwright headless Chromium opened directly on a bare `file://` HTML host (`Origin: null`, no restrictive CSP), running browser `fetch()` against every new external API endpoint proposed for Wave 3.

> Note: 19 of the 20 new tools in Wave 3 are **100% zero-network offline**. Only `biodiversity.html` introduces a new external API host (`api.gbif.org`), alongside already-verified `api.zippopotam.us`.

## Probe Results

| Probe Key | Endpoint URL | HTTP Status | Latency | Payload | Verdict |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `gbif-species` | `https://api.gbif.org/v1/species/search?q=monarch+butterfly&limit=3` | **200 OK** | 857 ms | 4,075 B | **CORS ✓ — Approved** |
| `gbif-match` | `https://api.gbif.org/v1/species/match?name=Danaus+plexippus` | **200 OK** | 468 ms | 450 B | **CORS ✓ — Approved** |
| `gbif-occ` | `https://api.gbif.org/v1/occurrence/search?decimalLatitude=34.0,34.1&decimalLongitude=-118.3,-118.2&hasCoordinate=true&limit=3` | **200 OK** | 575 ms | 20,376 B | **CORS ✓ — Approved** |

## Design Constraints Derived from Probe
- **Bounding box & limit discipline:** `occurrence/search` at `±0.05°` around Los Angeles returned 319,922 total matching records; requesting `limit=25` kept responses compact (~20 KB, <600 ms). `biodiversity.html` will always pass a tight bounding box (`±0.12°`, ~8 mi) and `limit=25`, caching compact normalized results for 24 hours under `suite.cache.gbif.*`.
- **Offline graceful resilience:** Taxonomic life-list (`suite.biodiversity.list`) and CSV export work 100% offline.
