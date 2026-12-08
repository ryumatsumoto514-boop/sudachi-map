# MAP — Vietnam edition report (second session; checked 2026-12-08)

## What changed (MAP files only)
- **data/areas.js**: 34 units per SPEC §5 (code, name, short, en, type, region, merged, + group/pref mirrors),
  `SM.data.regions`, cited header. **Types updated**: Đồng Nai (in force 30/4/2026), Quảng Ninh (1/9/2026) and
  **Bắc Ninh** (20/9/2026) are now centrally-run cities → `type:'city'`, name "Thành phố …" (9 cities + 25 provinces).
  Sources in the header (luatvietnam.vn, lsvn.vn).
- **js/views/map.js**: rewritten (≈ 1200 lines, was 3400 Tokyo-specific). All strings `{en, vi}` (no ja/jr), no
  `lang()==='en'` layout checks, no ward/town/street/Tama/kanto logic, nothing loads deleted files. Province picker
  (SM.sheet) grouped Miền Bắc / Trung / Nam, search folds diacritics (`SM.matchUtil.norm`) and finds old names
  (“binh duong” → TP. Hồ Chí Minh, shown as “gồm cả Bình Dương cũ”). Pins from `locations[].lat/lng`
  (null = listed with “Chưa có trên bản đồ”, not pinned); pin letter = `SM.CATS[k].letter`; clusters split on zoom.
  Audience switch (Lớp 6–9 / Lớp 10–12 / Mọi người), category chips with counts, phone Map | List switch,
  peek card (call, program page, Google Maps, see in list), Esc closes. Routes `#/map`, `#/map/CODE`,
  `#/map/CODE/progId~i` (program.js "show on map"), `#/map/all/…`, `?simple=1` forces the SVG map.
  `SM.mapView` test hooks (engine, state, pins, lazy).
- **css/map.css**: rewritten (≈ 330 lines). Phone: controls, then full-bleed frame + list; desktop ≥ 1100: map
  sticky on the left (full height), column on the right (clamp 400–520 px).
- **data/geo.js**: rebuilt (36 KB): 34 provinces, neighbours, Hoàng Sa / Trường Sa dots + labels, Biển Đông.
- **data/map/**: re-baked base.js (island labels en: “Hoang Sa (Paracel) Islands, Viet Nam”, “Truong Sa (Spratly)
  Islands, Viet Nam”; lighter neighbours / lakes / roads: 421 → 349 KB). detail.js, city/{hanoi,hcmc,danang,
  haiphong,cantho,hue}.js unchanged from session 1 (Huế was present). README.md rewritten.
- Build kit (outside repo, /home/user/mapbuild): new `scripts/prep_adm1.py` (reproduces work/adm1.geojson exactly),
  `scripts/build_geo.py`, `test/app.js` (puppeteer run of the real app).

## Data sources + licences
- Boundaries (34 official units) + archipelagos: OCHA/HDX COD-AB Viet Nam (valid_from 2026-02-18), CC BY-IGO.
- Neighbours: Natural Earth 10m admin-0 v5.1.1, public domain (land only; no maritime/claim lines).
- Roads, water, names: © OpenStreetMap contributors (ODbL) via OpenFreeMap tiles (© OpenMapTiles); city points via Nominatim.
- MapLibre GL JS 4.7.1, BSD-3-Clause. On-map credit line in vi/en + full text under “Về bản đồ này”.

## Sizes
- data/map + js/vendor = 4.43 MB (≲ 6 MB). Lazy: detail.js 1.45 MB (z ≥ 7.6 / idle), cities 119–546 KB each (z ≥ 9.2).
- First paint of #/map: 1.38 MB raw / 0.58 MB gzip (MapLibre 0.87 MB of it; data part 0.41 MB). **Over the
  1.2 MB raw target** because of the vendored MapLibre; gzip transfer is well under.

## Tested (headless Chrome, swiftshader, port 8105, real data: 60 programs, 57 locations, 44 with coordinates)
390×844, 320×640, 1280×800; vi and en; #/map, #/map/01 (+ zoom 13 → Hà Nội city detail loads), #/map/79
(+ city detail, pin tap → peek), picker search “binh duong”, picker select (sheet) → TP.HCM, list pane, program
deep link #/map/79/vn-ngo-maisonchance-home~0, dark theme (setStyle on re-render), #/map?simple=1 (phone + desktop
Hà Nội). Islands visible and labelled at country zoom. No console errors, no page errors, no Japanese in
body.innerText, no horizontal overflow. tools/strings-check.js: nothing for map.js.

## Gaps
- City street detail covers the central box of the six city files, not whole provinces.
- Province tap-to-select on the map only at zoom ≤ 8.2 (avoids accidental picks while panning a city).
- Simple SVG map: drag, wheel and buttons; no pinch zoom.
- 13 locations have null coordinates (listed, not pinned).

## For other agents
- **GOV / NGO / FIND / ENGINE**: Bắc Ninh, Quảng Ninh and Đồng Nai are “Thành phố …” now; check texts that say
  “tỉnh Bắc Ninh / tỉnh Quảng Ninh / tỉnh Đồng Nai” and use `SM.data.prefs[i].name` / `.type`.
- **Integrator**: `dist/` is a stale Japanese build; rebuild. launch.js MAP_JS list (base.js, style.js) unchanged and correct.
