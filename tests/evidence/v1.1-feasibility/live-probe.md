# Local Sea v1.1 Wave 1 — Live `file://` Feasibility & CORS Probe Evidence

**Date:** 2026-11-27  
**Environment:** Headless Chrome / Playwright opening a local `file://` HTML probe (`Origin: null`), plus Python `urllib` header inspection.

## Summary Matrix

| Endpoint / Surface | Tool(s) | `file://` Browser Fetch | ACAO Header | Decision |
| :--- | :--- | :---: | :--- | :--- |
| `https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/{vin}?format=json` | `vin.html` | **HTTP 200 ✓** | `*` | **Approved** (keyless, CORS-open) |
| `https://api.nhtsa.gov/recalls/recallsByVehicle?...` | `vin.html` | **HTTP 200 ✓** | echoes `null` (`Vary: Origin`) | **Approved** (keyless, CORS-open) |
| `https://api.nhtsa.gov/complaints/complaintsByVehicle?...` | `vin.html` | **HTTP 200 ✓** | echoes `null` (`Vary: Origin`) | **Approved** (keyless, CORS-open) |
| `https://api.nhtsa.gov/SafetyRatings/modelyear/{y}/make/{m}/model/{mo}` | `vin.html` | **HTTP 200 ✓** | echoes `null` (`Vary: Origin`) | **Approved** (keyless, CORS-open) |
| `https://world.openfoodfacts.org/api/v2/product/{barcode}.json` | `foodscan.html` | **HTTP 200 ✓** | `*` | **Approved** (keyless, CORS-open) |
| `https://world.openfoodfacts.org/api/v2/search?...` | `foodscan.html` | **HTTP 200 ✓** | `*` | **Approved** (keyless, CORS-open) |
| `https://world.openfoodfacts.org/cgi/search.pl?...` | *(rejected)* | **BLOCKED ✗** | none | **Rejected** — use `/api/v2/search` instead |
| `https://banks.data.fdic.gov/api/institutions` | `consumercheck.html` | **HTTP 200 ✓** | `*` | **Approved** (4,204+ active institutions, keyless) |
| `https://banks.data.fdic.gov/api/financials` | `consumercheck.html` | **HTTP 200 ✓** | `*` | **Approved** (quarterly assets/deposits/equity) |
| `https://banks.data.fdic.gov/api/locations` | `consumercheck.html` | **HTTP 200 ✓** | `*` | **Approved** (branch directory by CERT/state) |
| `https://banks.data.fdic.gov/api/failures` | `consumercheck.html` | **HTTP 200 ✓** | `*` | **Approved** (4,117 historical failures) |
| `https://api.fdic.gov/banks` | *(rejected)* | **HTTP 404 ✗** | `*` | **Rejected** — canonical host is `banks.data.fdic.gov/api/*` |
| `https://www.consumerfinance.gov/data-research/consumer-complaints/search/api/v1/` | *(link-out only)* | **BLOCKED ✗** (403 / `Failed to fetch`) | none | **Rejected for direct fetch** — `consumercheck.html` uses live FDIC APIs + honest pre-filtered official CFPB link-out per `API-AND-RELAY.md` §4–5 |
| `https://api.weather.gov/stations/{ICAO}/observations/latest` | `airport.html` | **HTTP 200 ✓** | `*` | **Approved** (live U.S. METARs; keep honest `aviationweather.gov` link-outs for TAFs / non-US / FAA delays) |
| `https://api.open-meteo.com/v1/forecast` (solar irradiance params) | `solar.html` | **Transient timeout on probe host** *(already live-verified CORS ✓ across `marine`, `normals`, `flight` in `CATALOG.md`)* | `*` (verified `CATALOG.md`) | **Approved with full offline clear-sky solar geometry model** so `solar.html` delivers complete PV/garden math offline AND enhances with live Open-Meteo GHI/DNI/GTI/cloud forecast when reachable |

## Key Engineering Takeaways

1. `foodscan.html` MUST use Open Food Facts **API v2** (`/api/v2/product/{barcode}.json` and `/api/v2/search`) and never legacy `/cgi/search.pl`.
2. `consumercheck.html` MUST target `https://banks.data.fdic.gov/api/{institutions,financials,locations,failures}` and link out honestly to `https://www.consumerfinance.gov/data-research/consumer-complaints/search/` instead of attempting CORS-blocked CFPB fetches.
3. `solar.html` MUST compute full offline clear-sky solar irradiance, peak sun hours, and tilted PV output mathematically from saved latitude/longitude + day of year, and overlay Open-Meteo's live hourly cloud/GHI/GTI forecast when online—so a slow or offline Open-Meteo connection never leaves the tool blank.
