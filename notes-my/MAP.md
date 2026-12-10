# MAP — Malaysia edition report (checked 2026-12-10)

## What changed (MAP files only)
- **data/areas.js**: 16 units per SPEC-my §5 (13 `state` + 3 `ft`), ISO 3166-2:MY codes 01–16, fields
  code, name ("Johor", "W.P. Kuala Lumpur"), short, en, type, region, merged (KL, WPKL, Penang, Malacca, NS,
  Johore, Trengganu, capitals …), `full {ms, en}`, group/pref mirrors. `SM.data.regions` = 5 groups with `{key, en, ms}`:
  Utara · Tengah · Selatan · Pantai Timur · Sabah, Sarawak dan Labuan. Cited header.
- **data/map/**: re-baked for Malaysia: base.js, style.js, detail.js, city/{kl,penang,jb,ipoh,kk,kuching}.js.
  Vietnam city files deleted. Name properties `ms` / `en` (no `vi`). README.md rewritten.
- **js/views/map.js**: all strings `{en, ms}` (natural Malay, "kamu"), "negeri"/"wilayah persekutuan" wording,
  picker grouped by the 5 regions (labels from SM.data.regions), search finds short/other names ("kl", "malacca"
  → shows "padan dengan “Malacca”"), audience switch Ting. 1–3 / Ting. 4–5 / Semua orang (en Form 1–3 / 4–5 /
  Everyone), Malaysian phone formatting (012-345 6789, 03-1234 5678, 088-123 456, 1-800-88-1234; free = 1800/999/112),
  fit button "MY", attribution ms/en, about-note on the peninsula + Borneo layout. Everything else as Vietnam.
- **css/map.css**: archipelago styles removed, header updated. **data/geo.js**: rebuilt (33 KB).
- **data/map/style.js**: islands layers removed, sea labels by zoom class, city labels prefer the right side, minZoom 3.2.

## Default view
Fit of both parts with the South China Sea between (no inset), even side margins; maxBounds [82,-24,138,30] so the
fit is never clamped on tall phone frames. 390 px → z 3.45, 320 px → z 3.16, desktop pane → z 4.04.

## Data sources + licences
- States: OCHA/HDX COD-AB Malaysia (cod-ab-mys, admin-1, valid_from 2021-02-11), CC BY-IGO. Feature
  "Spratly Islands" (XSI) dropped.
- Neighbours: Natural Earth 10m admin-0 v5.1.1, public domain; no maritime/claim lines, no Spratly parts.
  Extract: `mapshaper -i raw/ne/ne_10m_admin_0_countries.shp -filter '["THA","SGP","IDN","BRN","PHL","VNM","KHM",
  "TLS","PNG","MMR","LAO","CHN","PGA","SCR","IND","BGD","AUS","TWN","BTN","NPL","LKA","HKG","MAC"].indexOf(ADM0_A3)>=0'
  -filter-fields ADM0_A3 -clip bbox=76,-30,144,36 -o format=geojson work_my/ne.geojson` (PGA/SCR then skipped).
- Roads, water, streets, places: © OpenStreetMap contributors (ODbL) via OpenFreeMap tiles (© OpenMapTiles,
  planet 2026-11-22); 48 city points via Nominatim (1 req/s, UA sudachi-map-build).
- Codes: ISO 3166-2:MY (iso.org OBP; list checked on en.wikipedia.org/wiki/ISO_3166-2:MY).
- MapLibre GL JS 4.7.1, BSD-3-Clause (js/vendor unchanged).

## Sizes
data/map + js/vendor = 3.81 MB (≲ 6 MB). First paint 1.20 MB raw / 0.39 MB gzip (MapLibre 0.87 MB of it).
Lazy: detail.js 0.85 MB (z ≥ 7.6 / idle); cities 134–936 KB (kl.js is the biggest: whole Klang Valley).

## Tested (headless Chrome swiftshader, port 8205, mapbuild/test_my/app.js, FIXTURE records — GOV files not there yet)
ms + en × 390/320/1280 × #/map, #/map/10 (Selangor), #/map/12 (Sabah), #/map?simple=1, #/map/13?simple=1: no
console/page errors, no Vietnamese or Japanese in body.innerText, no horizontal overflow. Also: KL zoom 13–14.5
(city/kl.js loads, streets + stations), Penang z13 dark theme, deep link #/map/14/t-kl-1~0 (peek card), picker
search "malacca"/"kl" and select Sabah → #/map/12. tools/strings-check.js: only dynamic-key notes for map.js.

## Gaps
- City detail covers the six boxes only (minor streets only in each core; KL tertiary roads only in the middle box).
- State tap-to-select on the map only at zoom ≤ 8.2; SVG map has no pinch zoom (as Vietnam).
- OSM street names in Penang/Ipoh/Kuching are sparse at z13 tiles. "kl" also matches Selangor via "Klang".
- COD-AB MYS boundaries date from 2021 (no state-level boundary change since, as far as I know).

## For other agents
- **UI-B (find.js)**: REGIONS_FALLBACK still has 3 Vietnam regions with `vi`; SM.data.regions now has 5 keys
  (north, central, south, east, borneo) with `{en, ms}`. Area type is 'state' | 'ft' (no 'city'/'province');
  `a.full.ms/en` holds the long official form.
- **GOV**: `pref` / `for.areas` = '01'…'16'; locations outside lng 99–120 / lat 0.5–8 are listed, not pinned.
- **Integrator**: when programs-my-*.js land, re-run mapbuild/test_my/app.js (it switches off the fixture by itself).
