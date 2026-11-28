# Local Sea v1.2.0 (Wave 2) — Live `file://` Feasibility & CORS Probe Evidence

**Date:** 2026-11-27  
**Environment:** Headless Chrome / Playwright opening a local `file://` HTML probe (`Origin: null`, no restrictive `connect-src`).

## Summary Matrix

| Endpoint / Surface | Target Tool | `file://` Fetch | Latency / Payload | Decision |
| :--- | :--- | :---: | :--- | :--- |
| `https://climate-api.open-meteo.com/v1/climate?...&models=EC_Earth3P_HR` | `climate.html` | **HTTP 200 ✓** | `1119 ms` · 657 B | **Approved** (CMIP6 projections, keyless, CORS ✓) |
| `https://eonet.gsfc.nasa.gov/api/v3/events?limit=5&status=open` | `hazards.html` | **HTTP 200 ✓** | `853 ms` · 3.6 KB | **Approved** (NASA EONET v3 global natural events) |
| `https://api.openalex.org/works?search=...` | `papers.html` | **HTTP 200 ✓** | `733 ms` · 1.8 KB | **Approved** (keyless works with shared daily budget; cache 24 h + document optional key) |
| `https://www.waterqualitydata.us/data/Station/search?...&mimeType=geojson` | `waterquality.html` | **HTTP 200 ✓** | `4356 ms` · 1.56 MB @ 10 mi | **Approved with strict bounding** (`within=5` mi default, stream/lake filter, recent date window) |
| `https://echodata.epa.gov/echo/cwa_rest_services.get_facilities?...` | `waterquality.html` | **HTTP 200 ✓** | `1291 ms` · 354 B | **Approved** (2-step `get_facilities` → `QID` → `get_qid` paginated results) |
| `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/.../JSON` | `homechem.html` | **CORS ✓** *(JSON readable)* | `973 ms` | **Approved** (compound lookup over 100% offline "Never Mix" & GHS/NFPA core) |
| `https://archive.org/advancedsearch.php?q=collection:gutenberg...&output=json` | `gutenberg.html` | **HTTP 200 ✓** | `737 ms` · 1.1 KB | **Approved** (replaces timed-out `gutendex.com`; paired with `openlibrary.org` HTTP 200 in 471 ms + 30-classic offline shelf) |
| `https://api.waterdata.usgs.gov/ogcapi/v0/collections/{monitoring-locations,latest-continuous}` | `rivers.html` *(upgrade)* | **HTTP 200 ✓** | `240–718 ms` | **Approved** (post-2027 OGC API healthy) |
| `https://api.water.noaa.gov/nwps/v1/gauges?bbox...&srid=EPSG_4326&catfim=false` | `rivers.html` *(upgrade)* | **HTTP 200 ✓** | `902 ms` · 21 KB | **Approved** (joins NOAA Action/Minor/Moderate/Major flood stages onto USGS gauges) |
| `https://api.gbif.org/v1/species/match?name=Quercus%20alba` | *(Wave 3 candidate)* | **HTTP 200 ✓** | `1024 ms` · 431 B | **Verified CORS ✓** for future `biodiversity.html` |
| `https://api.open-meteo.com/v1/forecast?...` (soil/cloud vars) | `soil.html`, `stargaze.html` | **Transient timeout** *(CORS ✓ in `CATALOG.md`)* | `>14 s` on probe host | **Approved with 100% offline core** (full USDA zones/germination/GDD + Meeus planetary ephemeris offline; live Open-Meteo overlay when reachable) |
| `https://data.cms.gov/provider-data/api/1/datastore/query/xubh-q36u/0` | *(replaced)* | **BLOCKED ✗** (`Failed to fetch`) | `498–1899 ms` | **Rejected for direct fetch** — swapped to `homechem.html` in Wave 2; official Medicare Care Compare link retained in `resources.html` |
| `https://gutendex.com/books` | *(replaced)* | **TIMEOUT ✗** (2/2 runs >12 s) | `>12–14 s` | **Replaced** with `archive.org` Project Gutenberg collection + `openlibrary.org` |

## Key Engineering Guardrails Applied

1. `waterquality.html` bounds Water Quality Portal queries (`within=5` mi default, `siteType`, recent `startDateLo`) to keep response payloads light and fast, and uses EPA ECHO's 2-step `QID` pagination.
2. `gutenberg.html` targets `archive.org/advancedsearch.php` (Project Gutenberg collection) and `openlibrary.org` rather than slow/flaky `gutendex.com`, plus embeds a 30-classic offline starter shelf.
3. `soil.html`, `stargaze.html`, and `homechem.html` deliver complete offline utility before any network call so slow/offline environments are never blank.
4. `rivers.html` keeps USGS OGC API as primary and joins bounded `api.water.noaa.gov/nwps/v1/gauges` flood-stage thresholds cleanly.
