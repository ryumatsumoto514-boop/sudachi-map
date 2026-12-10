# data/map — the baked map of Malaysia (MAP)

Everything the map draws is in these files. Nothing is fetched from another site at runtime: MapLibre GL JS
(vendored in `js/vendor/`) reads in-memory GeoJSON, labels are drawn with the page fonts (TinySDF), and the lazy
files are plain `<script>` tags from this site (`script-src 'self'`, `connect-src 'none'` is fine).

Default view: Peninsular Malaysia and Malaysian Borneo (Sabah, Sarawak, Labuan) together, in their real places,
with the South China Sea between them (no inset). Phone 390 px ≈ zoom 3.45, desktop map pane ≈ zoom 4.

## Files

| File | Bytes (gzip) | Loaded | Contents |
| --- | --- | --- | --- |
| `base.js` | 176 KB (≈125 KB) | with the map (`SM.loadMapLib`, js/launch.js) | decoder `SM.data.mapDecode`, `SM.data.mapMeta` (bounds, peninsula / borneo boxes, state boxes, city boxes, attribution ms / en), `SM.data.mapLayers`: 16 states (simplified, 400 m), state borders, land border, neighbours (grey), big lakes, rivers, motorways / trunk roads, state labels, 48 city points, sea and country labels |
| `style.js` | 23 KB (7 KB) | with the map | `SM.mapStyle`: MapLibre style (light / dark, ms / en, big text), lazy loading, state select / hover, `provinceAt`, `areaBounds` |
| `detail.js` | 852 KB (554 KB) | lazily, at zoom ≥ 7.6 or when the browser is idle | states at 60 m, borders, lakes, rivers, primary roads |
| `city/kl.js` | 936 KB (489 KB) | lazily, at zoom ≥ 9.2 over the city box | Kuala Lumpur, Putrajaya and the Klang Valley (Petaling Jaya, Shah Alam, Klang, Subang, Kajang): streets, street names, water, parks, campuses, rail, place / station labels |
| `city/penang.js` | 168 KB (91 KB) | 〃 | George Town and Butterworth |
| `city/jb.js` | 256 KB (133 KB) | 〃 | Johor Bahru (clipped to Malaysian land; Singapore stays grey) |
| `city/ipoh.js` | 207 KB (99 KB) | 〃 | Ipoh |
| `city/kk.js` | 134 KB (73 KB) | 〃 | Kota Kinabalu |
| `city/kuching.js` | 183 KB (93 KB) | 〃 | Kuching |
| `../geo.js` | 33 KB (13 KB) | with the map view (index.html lazy list) | the simple SVG map + loading placeholder: 16 states (1.5 km), neighbours, label points, boxes, sea label points |

Totals: `data/map` + `js/vendor` = 3.81 MB (≲ 6 MB). First paint of `#/map` = MapLibre 0.87 MB + base + style +
geo.js + map.js + map.css = 1.20 MB on disk, 0.39 MB gzipped.

## Sources and licences

- **State boundaries (13 states + 3 federal territories)**: OCHA / HDX "Malaysia – Subnational Administrative
  Boundaries" (COD-AB, `cod-ab-mys`, admin-1, features `valid_from 2021-02-11`, downloaded 2026-12-10).
  Licence: Creative Commons Attribution for Intergovernmental Organisations (CC BY-IGO).
  https://data.humdata.org/dataset/cod-ab-mys — the COD feature "Spratly Islands" (pcode XSI) is NOT drawn.
- **Neighbouring countries** (Thailand, Singapore, Indonesia, Brunei, the Philippines and further away; grey land
  only, no borders at sea, no claim lines, no Spratly feature of any country): Natural Earth 1:10m admin-0
  countries v5.1.1, public domain. https://www.naturalearthdata.com/
- **Roads, rivers, lakes, parks, rail, street and place names**: © OpenStreetMap contributors, ODbL 1.0
  (https://www.openstreetmap.org/copyright), from OpenFreeMap vector tiles (planet 2026-11-22, OpenMapTiles
  schema, © OpenMapTiles), zoom 7 / 9 (national) and 13 / 14 (cities). Only Latin-script names are kept (Jawi,
  Chinese and Tamil forms are dropped); transit line codes ("KA02 …") are cut from station labels.
- **City points** (48 state capitals and big towns): OSM Nominatim lookups (one request per second, generic
  User-Agent), © OpenStreetMap contributors, ODbL.
- **State codes**: ISO 3166-2:MY (MY-01 … MY-16), see `data/areas.js`.
- **Renderer**: MapLibre GL JS 4.7.1, BSD-3-Clause (`js/vendor/maplibre-gl.LICENSE.txt`).
- On-map credit (map.js `map.attr`, ms / en): "Sempadan: OCHA COD-AB (CC BY-IGO) · © OpenMapTiles © penyumbang
  OpenStreetMap · Natural Earth" / "Boundaries: OCHA COD-AB (CC BY-IGO) · © OpenMapTiles © OpenStreetMap
  contributors · Natural Earth"; the full sentence is under "Tentang peta ini / About this map".

## Disputed areas

No disputed claim is drawn: no maritime boundary or claim line of any country, no Spratly feature (of any
country), no line through Sabah other than the state's own land borders. Seas are labelled with their neutral
names: Selat Melaka / Strait of Malacca, Laut China Selatan / South China Sea, Laut Sulu / Sulu Sea, Laut
Sulawesi / Celebes Sea (+ Laut Andaman, Teluk Siam from zoom 5).

## Encoding

Each layer is `{t: 'P'|'L'|'T', n, g, p}`: coordinates quantised to 1e-5°, delta + zigzag varints, base64url;
properties column-wise. `SM.data.mapDecode(layer)` (in base.js) returns GeoJSON. Name properties are `ms` / `en`.

## How to rebuild

The build kit lives outside the repo: `/home/user/mapbuild/my/` (scripts), `raw_my/` (downloads — untrusted, run
Python with `-I`), `work_my/` (intermediates); Node `mapshaper` + `puppeteer-core` in `/home/user/mapbuild/node_modules`.

1. Download `mys_admin_boundaries.geojson.zip` from the HDX page above into `raw_my/cod/` and unzip;
   `python3 -I my/prep_adm1.py` → `work_my/adm1.geojson` (`code` = ISO number, XSI dropped).
2. Natural Earth: `mapshaper -i raw/ne/ne_10m_admin_0_countries.shp -filter '<list of ADM0_A3>' -filter-fields ADM0_A3
   -clip bbox=76,-30,144,36 -o format=geojson work_my/ne.geojson` (exact command in notes-my/MAP.md).
3. `python3 -I my/fetch_tiles.py national 7 9`, then `… <city> 13` and `… <city> 14` for each key of
   `my/cities.json`; `node my/decode.js 7|9 transportation,water,waterway work_my/z7|z9.ndjson`,
   `node my/decode.js 13 transportation,transportation_name,water,waterway,park,landcover,landuse,water_name,poi work_my/z13.ndjson`,
   `node my/decode.js 14 poi work_my/z14poi.ndjson`.
4. `python3 -I my/geocode_cities.py` — city points (cached in `raw_my/nominatim/cities.json`).
5. `python3 -I my/build_base.py /path/to/repo` — national packs (reads `data/areas.js` for names).
6. `python3 -I my/build_cities.py` — `work_my/city_<key>.json`.
7. `python3 -I my/bake_js.py /path/to/repo` — writes `base.js`, `detail.js`, `city/*.js`.
8. `python3 -I my/build_geo.py /path/to/repo` — writes `data/geo.js`.

Test with `mapbuild/test_my/app.js` (real app on port 8205; uses `test_my/fixture.js` until GOV's
`data/programs-my-*.js` exist).
