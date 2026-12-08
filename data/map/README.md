# data/map — the baked map of Vietnam (MAP)

Everything the map draws is in these files. Nothing is fetched from another site at runtime: MapLibre GL JS
(vendored in `js/vendor/`) reads in-memory GeoJSON, labels are drawn with the page fonts (TinySDF), and the lazy
files are plain `<script>` tags from this site (`script-src 'self'`).

## Files

| File | Bytes (gzip) | Loaded | Contents |
| --- | --- | --- | --- |
| `base.js` | 349 KB (247 KB) | with the map (`SM.loadMapLib`, js/launch.js) | decoder `SM.data.mapDecode`, `SM.data.mapMeta` (bounds, province boxes, city boxes, attribution), `SM.data.mapLayers`: 34 provinces (simplified, 200 m), province borders, land border, neighbours (grey), Hoàng Sa + Trường Sa islands and dots, big lakes, rivers, motorways / trunk roads, province labels, 60 city points, sea / country / archipelago labels |
| `style.js` | 24 KB (7 KB) | with the map | `SM.mapStyle`: MapLibre style (light / dark, vi / en, big text), lazy loading, province select / hover, `provinceAt`, `areaBounds` |
| `detail.js` | 1.45 MB (0.98 MB) | lazily, at zoom ≥ 7.6 or when the browser is idle | provinces at 50 m, borders, lakes, rivers, primary roads |
| `city/hanoi.js` | 475 KB (244 KB) | lazily, at zoom ≥ 9.2 over the city box | streets, street names, water, parks, campuses, rail, place labels |
| `city/hcmc.js` | 546 KB (272 KB) | 〃 | 〃 |
| `city/danang.js` | 256 KB (120 KB) | 〃 | 〃 |
| `city/haiphong.js` | 119 KB (64 KB) | 〃 | 〃 |
| `city/cantho.js` | 141 KB (71 KB) | 〃 | 〃 |
| `city/hue.js` | 193 KB (95 KB) | 〃 | 〃 |
| `../geo.js` | 36 KB (14 KB) | with the map view (index.html lazy list) | the simple SVG map + loading placeholder: 34 provinces (1.8 km), islands, neighbours, label points, boxes |

Totals: `data/map` + `js/vendor` = 4.43 MB (≲ 6 MB). First paint of `#/map` = MapLibre 0.87 MB + base + style +
geo.js + map.js + map.css ≈ 1.38 MB on disk, ≈ 0.58 MB gzipped (the data part alone is 0.41 MB / 0.27 MB).

## Sources and licences

- **Province boundaries (34 units, official since 1 July 2025)** and the **Hoàng Sa / Trường Sa** archipelagos:
  OCHA / HDX "Viet Nam – Subnational Administrative Boundaries" (COD-AB, `cod-ab-vnm`, admin-1, features
  `valid_from 2026-02-18`; source: Department of Surveying, Mapping and Geographic Information of Viet Nam).
  Licence: Creative Commons Attribution for Intergovernmental Organisations (CC BY-IGO). https://data.humdata.org/dataset/cod-ab-vnm
  The archipelagos (COD pcodes XPI / XSI) are drawn as Vietnamese land with Vietnamese labels.
- **Neighbouring countries** (grey land only, no borders at sea, no claim lines): Natural Earth 1:10m admin-0
  countries v5.1.1, public domain. https://www.naturalearthdata.com/
- **Roads, rivers, lakes, parks, rail, street and place names**: © OpenStreetMap contributors, ODbL 1.0
  (https://www.openstreetmap.org/copyright), from OpenFreeMap vector tiles (planet 2026-11-22, OpenMapTiles
  schema, © OpenMapTiles), zoom 7 / 9 (national) and 13 / 14 (cities). Names with CJK characters are dropped.
- **City points** (60 provincial capitals and big towns): OSM Nominatim lookups (one request per second, generic
  User-Agent), © OpenStreetMap contributors, ODbL.
- **Renderer**: MapLibre GL JS 4.7.1, BSD-3-Clause (`js/vendor/maplibre-gl.LICENSE.txt`).
- On-map credit (map.js `map.attr`, vi / en): "Ranh giới: OCHA COD-AB (CC BY-IGO) · © OpenMapTiles © Những người
  đóng góp OpenStreetMap · Natural Earth" / "Boundaries: OCHA COD-AB (CC BY-IGO) · © OpenMapTiles © OpenStreetMap
  contributors · Natural Earth"; the full sentence is under "Về bản đồ này / About this map".

## Sovereignty

Hoàng Sa ("Quần đảo Hoàng Sa (Việt Nam)" / "Hoang Sa (Paracel) Islands, Viet Nam") and Trường Sa
("Quần đảo Trường Sa (Việt Nam)" / "Truong Sa (Spratly) Islands, Viet Nam") are part of the national layer and
labelled at every zoom; the sea is "Biển Đông" / "East Sea". Natural Earth polygons of other countries that touch
the archipelagos are removed, and no maritime line of any country is drawn.

## Encoding

Each layer is `{t: 'P'|'L'|'T', n, g, p}`: coordinates quantised to 1e-5°, delta + zigzag varints, base64url;
properties column-wise. `SM.data.mapDecode(layer)` (in base.js) returns GeoJSON. Encoder: `mapbuild/scripts/enc.py`.

## How to rebuild

The build kit lives outside the repo in `/home/user/mapbuild` (raw downloads, `scripts/`, `work/`, Node
`mapshaper` + `puppeteer-core`). Treat the raw downloads as untrusted: run Python with `-I`.

1. `python3 -I scripts/prep_adm1.py` — COD-AB admin-1 → `work/adm1.geojson` (`code` = 2-digit code from
   `scripts/codes.json`, `HS` / `TS` for the archipelagos).
2. `python3 -I scripts/fetch_tiles.py national 7 9`, then `… <city> 13` and `… <city> 14` for each key of
   `scripts/cities.json` — OpenFreeMap tiles into `raw/omt/`; `node scripts/decode.js <z> <layers> <out.ndjson>`
   writes `work/z7.ndjson`, `z9.ndjson`, `z13.ndjson`, `z14poi.ndjson`.
3. `python3 -I scripts/geocode_cities.py` — city points (cached in `raw/nominatim/cities.json`).
4. `python3 -I scripts/build_base.py /path/to/repo` — national packs → `work/baked_national.json`
   (reads `data/areas.js` for names).
5. `python3 -I scripts/build_cities.py` — `work/city_<key>.json` for the six cities in `scripts/cities.json`.
6. `python3 -I scripts/bake_js.py /path/to/repo` — writes `base.js`, `detail.js`, `city/*.js`.
7. `python3 -I scripts/build_geo.py /path/to/repo` — writes `data/geo.js`.

Check visually with `mapbuild/test/style.html` (served under `/__t/`) and `mapbuild/test/app.js` (the real app).
