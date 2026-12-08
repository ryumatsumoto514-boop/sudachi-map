/* Bản đồ Rời Tổ — data/map/style.js (MAP)
   MapLibre style + small offline helpers for the baked Vietnam map (data/map/base.js, detail.js, city/<key>.js).
   Classic script, no network: every source is an in-memory GeoJSON object, labels are drawn with the page font
   through MapLibre's TinySDF path (no glyph server: the 'smglyph' protocol answers empty and attach() makes every
   character a local glyph), and the lazy files are added as <script> tags (script-src 'self' is enough).

   Use (js/views/map.js):
     SM.mapStyle.prepare(maplibregl)
     var map = new maplibregl.Map(Object.assign({ container, style: SM.mapStyle.build({ lang: 'vi', theme: 'light' }),
                 localIdeographFontFamily: SM.mapStyle.fontFamily, maxBounds: SM.data.mapMeta.maxBounds }, SM.mapStyle.mapOptions));
     SM.mapStyle.attach(map, { theme: 'light' })   // local glyphs, lazy detail.js (z ≥ 7.6) + city files (z ≥ 10)
     SM.mapStyle.select(map, '79')                  // tint one province (null clears); areaBounds('79') → [w,s,e,n]
   Layers, sources and data: data/map/README.md.
   Sovereignty: the Hoàng Sa and Trường Sa archipelagos are drawn as Vietnamese land with their names; no other
   claim line of any country is drawn anywhere (the neighbours are plain grey land without maritime lines). */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};

  var FONT = '"Be Vietnam Pro", "Noto Sans", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
  var EMPTY = { type: 'FeatureCollection', features: [] };
  var PAL = {
    light: {
      sea: '#DCE8F0', seaText: '#3D5F80', land: '#F7F6F2', other: '#E6E4DD', otherLine: '#D2CFC6', otherText: '#6B6962',
      water: '#C9DCEA', river: '#A9C6DD', green: '#D9E8CF', campus: '#EEEADF',
      road: '#FFFFFF', roadCase: '#CFC9BB', trunk: '#FBE7C2', trunkCase: '#D4B47E', motor: '#F6D38F', motorCase: '#B98E45',
      minor: '#FFFFFF', minorCase: '#DEDAD0', rail: '#8C8A83',
      prov: '#A9A69C', nat: '#5E5D57', selFill: '#E3F0E8', selLine: '#1B1B19', hov: '#EEF5F0',
      text: '#1B1B19', text2: '#4A4944', text3: '#6B6962', halo: '#FFFFFF', isl: '#0B6A41'
    },
    dark: {
      sea: '#1A2630', seaText: '#8FB0CC', land: '#24241F', other: '#171715', otherLine: '#2A2A27', otherText: '#8F8D85',
      water: '#1F3242', river: '#2D4354', green: '#25331F', campus: '#2A2924',
      road: '#3A3935', roadCase: '#2A2A27', trunk: '#4B4436', trunkCase: '#2E2A22', motor: '#5A4B30', motorCase: '#2E2A22',
      minor: '#333230', minorCase: '#262624', rail: '#77756E',
      prov: '#5E5C55', nat: '#A4A29A', selFill: '#15291F', selLine: '#F2F0E8', hov: '#1D2A22',
      text: '#F2F0E8', text2: '#D2D0C8', text3: '#A3A198', halo: '#1C1C1A', isl: '#8FD3AE'
    }
  };
  var MED = ['Be Vietnam Pro Medium'], BOLD = ['Be Vietnam Pro Bold'], REG = ['Noto Sans Regular'];

  function layers() { return SM.data.mapLayers || {}; }
  function meta() { return SM.data.mapMeta || {}; }
  function fc(list) { return { type: 'FeatureCollection', features: list }; }
  function z(stops) { return ['interpolate', ['exponential', 1.5], ['zoom']].concat(stops); }
  function zl(stops) { return ['interpolate', ['linear'], ['zoom']].concat(stops); }
  /* zoom on the outside, a per-class match inside each stop: zc('c', [[11, [a, b, c, …, else]], [15, […]]]) */
  function zc(key, stops, lin) {
    var out = ['interpolate', lin ? ['linear'] : ['exponential', 1.5], ['zoom']];
    stops.forEach(function (s) {
      var v = s[1];
      if (!Array.isArray(v)) { out.push(s[0], v); return; }
      var m = ['match', ['get', key]];
      for (var i = 0; i < v.length - 1; i++) m.push(v[i][0], v[i][1]);
      m.push(v[v.length - 1]);
      out.push(s[0], m);
    });
    return out;
  }

  /* ------------------------------------------------------------------ lazy data (detail + cities) */
  var LZ = { detail: false, cities: {}, decoded: {} };
  function decodePack(key) {
    if (LZ.decoded[key]) return LZ.decoded[key];
    var raw = SM.data.mapPack && SM.data.mapPack[key];
    if (!raw || !SM.data.mapDecode) return null;
    var out = {};
    for (var k in raw) if (raw[k] && raw[k].g !== undefined) out[k] = SM.data.mapDecode(raw[k]);
    out.meta = raw.meta || null;
    LZ.decoded[key] = out;
    return out;
  }
  // the data a source shows now: the detail version once it is in, the base one before
  function nat(name) {
    var d = LZ.detail && decodePack('detail');
    return (d && d[name]) || layers()[name] || EMPTY;
  }
  function cityData(name) {
    var all = [];
    Object.keys(LZ.cities).sort().forEach(function (k) {
      var d = LZ.cities[k] && decodePack('city:' + k);
      if (d && d[name]) Array.prototype.push.apply(all, d[name].features);
    });
    return fc(all);
  }
  var CITY_SRC = ['water', 'waterways', 'green', 'campus', 'roads', 'names', 'labels'];

  /* ------------------------------------------------------------------ style */
  var current = { lang: 'vi', theme: 'light', selected: null, big: false };
  function nameExpr(lang) {
    return lang === 'en' ? ['coalesce', ['get', 'en'], ['get', 'vi']] : ['coalesce', ['get', 'vi'], ['get', 'en']];
  }
  function build(opts) {
    opts = opts || {};
    current.lang = opts.lang === 'en' ? 'en' : 'vi';
    current.theme = opts.theme === 'dark' ? 'dark' : 'light';
    current.big = !!opts.big;
    if (opts.selected !== undefined) current.selected = opts.selected || null;
    var P = PAL[current.theme], L = layers(), NM = nameExpr(current.lang), k = current.big ? 1.2 : 1;
    function ts(v) {
      if (k === 1) return v;
      if (typeof v === 'number') return Math.round(v * k * 10) / 10;
      if (Array.isArray(v) && v[0] === 'interpolate') return v.map(function (x, i) { return i >= 4 && i % 2 === 0 ? ts(x) : x; });
      if (Array.isArray(v) && v[0] === 'match') return v.map(function (x, i) { return i >= 2 && (i % 2 === 1 || i === v.length - 1) ? ts(x) : x; });
      return v;
    }
    function src(data, extra) { var s = { type: 'geojson', data: data, buffer: 64, tolerance: 0.45 }; for (var x in extra || {}) s[x] = extra[x]; return s; }
    var sources = {
      neighbors: src(L.neighbors || EMPTY, { maxzoom: 9 }),
      provinces: src(nat('provinces'), { promoteId: 'code', maxzoom: 12 }),
      provBorders: src(nat('provBorders'), { maxzoom: 12 }),
      natBorder: src(nat('natBorder'), { maxzoom: 12 }),
      islands: src(L.islands || EMPTY, { maxzoom: 14 }),
      islandPts: src(L.islandPts || EMPTY),
      water: src(nat('water'), { maxzoom: 11 }),
      rivers: src(nat('rivers'), { maxzoom: 11 }),
      roads: src(nat('roads'), { maxzoom: 11 }),
      provLabels: src(L.provLabels || EMPTY),
      cities: src(L.cities || EMPTY),
      labels: src(L.labels || EMPTY)
    };
    CITY_SRC.forEach(function (n) { sources['c-' + n] = src(cityData(n), { maxzoom: 15 }); });
    var selOn = function (on, off) { return ['case', ['boolean', ['feature-state', 'sel'], false], on, off]; };
    var CITYZ = 9.6;
    var lyr = [
      { id: 'bg', type: 'background', paint: { 'background-color': P.sea } },
      { id: 'neighbors', type: 'fill', source: 'neighbors', paint: { 'fill-color': P.other, 'fill-antialias': true } },
      { id: 'neighbors-line', type: 'line', source: 'neighbors', paint: { 'line-color': P.otherLine, 'line-width': 0.8 } },
      { id: 'prov-fill', type: 'fill', source: 'provinces', paint: {
        'fill-color': ['case', ['boolean', ['feature-state', 'sel'], false], P.selFill, ['boolean', ['feature-state', 'hov'], false], P.hov, P.land],
        'fill-color-transition': { duration: 320 } } },
      { id: 'islands', type: 'fill', source: 'islands', paint: { 'fill-color': P.land } },
      { id: 'islands-line', type: 'line', source: 'islands', paint: { 'line-color': P.nat, 'line-width': z([6, 0.6, 12, 1.2]) } },
      { id: 'island-dots', type: 'circle', source: 'islandPts', maxzoom: 10, paint: {
        'circle-radius': zl([4, 1.6, 8, 2.6, 10, 3]), 'circle-color': P.land, 'circle-stroke-color': P.nat, 'circle-stroke-width': 1 } },
      { id: 'water', type: 'fill', source: 'water', paint: { 'fill-color': P.water } },
      { id: 'rivers', type: 'line', source: 'rivers', minzoom: 6, layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': P.river, 'line-width': z([6, 0.6, 10, 1.4, 13, 2.2]) } },
      { id: 'c-green', type: 'fill', source: 'c-green', minzoom: CITYZ, paint: { 'fill-color': P.green, 'fill-opacity': zl([CITYZ, 0, CITYZ + 0.6, 1]) } },
      { id: 'c-campus', type: 'fill', source: 'c-campus', minzoom: 12, paint: { 'fill-color': P.campus, 'fill-opacity': zl([12, 0, 12.6, 1]) } },
      { id: 'c-water', type: 'fill', source: 'c-water', minzoom: CITYZ, paint: { 'fill-color': P.water } },
      { id: 'c-waterways', type: 'line', source: 'c-waterways', minzoom: 11, layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': P.river, 'line-width': zc('c', [[11, [[0, 1.6], 0.8]], [15, [[0, 5], 2.4]]]) } },
      // national roads (base z7 → detail z9): motorway / trunk / primary; under the city roads, which take over at z ≥ 11
      { id: 'roads-case', type: 'line', source: 'roads', minzoom: 5.5, filter: ['<=', ['get', 'c'], 1], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: {
        'line-color': ['match', ['get', 'c'], 0, P.motorCase, P.trunkCase], 'line-width': z([6, 1.4, 9, 3, 12, 6]), 'line-opacity': zl([10.6, 1, 11.2, 0]) } },
      { id: 'roads', type: 'line', source: 'roads', minzoom: 5.5, layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: {
        'line-color': ['match', ['get', 'c'], 0, P.motor, 1, P.trunk, P.road], 'line-width': zc('c', [[6, [[2, 0.4], 0.7]], [9, [[2, 1.1], 1.8]], [12, [[2, 3], 4.4]]]),
        'line-opacity': zl([10.6, 1, 11.2, 0]) } },
      { id: 'c-rail', type: 'line', source: 'c-roads', minzoom: 11, filter: ['==', ['get', 'c'], 6], paint: { 'line-color': P.rail, 'line-width': z([11, 0.8, 15, 1.8]), 'line-dasharray': [3, 2] } },
      { id: 'c-roads-case', type: 'line', source: 'c-roads', minzoom: 10.6, filter: ['<', ['get', 'c'], 6], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: {
        'line-color': ['match', ['get', 'c'], 0, P.motorCase, 1, P.trunkCase, 2, P.trunkCase, 5, P.minorCase, P.roadCase],
        'line-width': zc('c', [[11, [[0, 4], [1, 3.6], [2, 3.2], [3, 2.4], [4, 1.6], 1]], [15, [[0, 14], [1, 13], [2, 12], [3, 10], [4, 8], 5]]]),
        'line-opacity': zc('c', [[10.6, [[4, 0], [5, 0], 0]], [11.2, [[4, 0], [5, 0], 1]], [11.6, [[5, 0], 0]], [12.2, [[5, 0], 1]], [12.6, [[5, 0], 1]], [13.2, 1]], true) } },
      { id: 'c-roads', type: 'line', source: 'c-roads', minzoom: 10.6, filter: ['<', ['get', 'c'], 6], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: {
        'line-color': ['match', ['get', 'c'], 0, P.motor, 1, P.trunk, 2, P.trunk, 5, P.minor, P.road],
        'line-width': zc('c', [[11, [[0, 2.6], [1, 2.2], [2, 2], [3, 1.4], [4, 0.9], 0.5]], [15, [[0, 11], [1, 10], [2, 9], [3, 7.5], [4, 6], 3.4]]]),
        'line-opacity': zc('c', [[10.6, [[4, 0], [5, 0], 0]], [11.2, [[4, 0], [5, 0], 1]], [11.6, [[5, 0], 0]], [12.2, [[5, 0], 1]], [12.6, [[5, 0], 1]], [13.2, 1]], true) } },
      { id: 'prov-borders', type: 'line', source: 'provBorders', layout: { 'line-join': 'round' }, paint: { 'line-color': P.prov, 'line-width': z([5, 0.7, 9, 1.4, 13, 2]), 'line-dasharray': [3, 1.5] } },
      { id: 'nat-border', type: 'line', source: 'natBorder', layout: { 'line-join': 'round' }, paint: { 'line-color': P.nat, 'line-width': z([5, 1.1, 9, 2, 13, 3]) } },
      { id: 'prov-sel-line', type: 'line', source: 'provinces', layout: { 'line-join': 'round' }, paint: {
        'line-color': P.selLine, 'line-width': z([5, 1.6, 9, 2.4, 13, 3]), 'line-opacity': selOn(1, 0), 'line-opacity-transition': { duration: 320 } } },
      // labels: sea, country, archipelagos, provinces, cities, city detail
      { id: 'label-sea', type: 'symbol', source: 'labels', filter: ['in', ['get', 'k'], ['literal', ['sea', 'sea2']]], layout: {
        'text-field': NM, 'text-font': MED, 'text-size': ts(zc('k', [[4, [['sea', 13], 10.5]], [8, [['sea', 18], 14]]], true)),
        'text-letter-spacing': ['match', ['get', 'k'], 'sea', 0.24, 0.12], 'text-max-width': 7, 'text-allow-overlap': false, 'symbol-sort-key': 1 },
        paint: { 'text-color': P.seaText, 'text-halo-color': P.sea, 'text-halo-width': 1, 'text-opacity': zc('k', [[5, [['sea2', 0], 1]], [5.4, [['sea2', 1], 1]], [9, [['sea2', 1], 1]], [9.6, [['sea2', 1], 0]], [10, [['sea2', 1], 0]], [10.6, [['sea2', 0], 0]]], true) } },
      { id: 'label-country', type: 'symbol', source: 'labels', filter: ['==', ['get', 'k'], 'ctry'], maxzoom: 9.5, layout: {
        'text-field': NM, 'text-font': MED, 'text-size': ts(zl([4, 11, 8, 14])), 'text-letter-spacing': 0.18, 'text-transform': 'uppercase', 'symbol-sort-key': 2 },
        paint: { 'text-color': P.otherText, 'text-halo-color': P.other, 'text-halo-width': 1 } },
      { id: 'label-islands', type: 'symbol', source: 'labels', filter: ['==', ['get', 'k'], 'isl'], layout: {
        'text-field': NM, 'text-font': BOLD, 'text-size': ts(zl([4, 10.5, 8, 13.5])), 'text-max-width': 8, 'text-allow-overlap': true, 'text-ignore-placement': false, 'symbol-sort-key': 0 },
        paint: { 'text-color': P.isl, 'text-halo-color': P.sea, 'text-halo-width': 1.4 } },
      { id: 'label-prov', type: 'symbol', source: 'provLabels', maxzoom: 10.4, filter: ['any', ['==', ['get', 'big'], 1], ['>=', ['zoom'], 6.2]], layout: {
        'text-field': current.lang === 'en' ? ['get', 'en'] : ['get', 'vi'], 'text-font': MED, 'text-size': ts(zl([5, 10.5, 8, 13.5, 10, 15])), 'text-max-width': 7,
        'text-padding': 3, 'symbol-sort-key': ['case', ['==', ['get', 'big'], 1], 3, 4] },
        paint: { 'text-color': P.text2, 'text-halo-color': P.halo, 'text-halo-width': 1.4, 'text-opacity': zl([9.8, 1, 10.4, 0]) } },
      { id: 'c-street-names', type: 'symbol', source: 'c-names', minzoom: 13, layout: {
        'symbol-placement': 'line', 'text-field': ['get', 'n'], 'text-font': REG, 'text-size': ts(zl([13, 10.5, 16, 13])), 'text-max-angle': 30, 'text-padding': 2,
        'symbol-sort-key': ['get', 'c'] },
        paint: { 'text-color': P.text3, 'text-halo-color': P.halo, 'text-halo-width': 1.4 } },
      { id: 'c-labels', type: 'symbol', source: 'c-labels', minzoom: 12, filter: ['any', ['<=', ['get', 'r'], 1], ['>=', ['zoom'], 13.4]], layout: {
        'text-field': NM, 'text-font': MED, 'text-size': ts(zl([12, 10.5, 16, 13])), 'text-max-width': 8, 'text-padding': 4,
        'symbol-sort-key': ['get', 'r'] },
        paint: { 'text-color': ['match', ['get', 'k'], 'water', P.seaText, 'park', '#43603A', P.text2], 'text-halo-color': P.halo, 'text-halo-width': 1.4 } },
      { id: 'city-dots', type: 'circle', source: 'cities', maxzoom: 11.5, filter: ['any', ['==', ['get', 'r'], 1], ['all', ['==', ['get', 'r'], 2], ['>=', ['zoom'], 6.4]], ['>=', ['zoom'], 7.6]], paint: {
        'circle-radius': zc('r', [[4, [[1, 3], 1.6]], [9, [[1, 4.5], 3]]], true), 'circle-color': P.halo, 'circle-stroke-color': P.text, 'circle-stroke-width': ['match', ['get', 'r'], 1, 2, 1.3],
        'circle-opacity': zl([10.8, 1, 11.5, 0]), 'circle-stroke-opacity': zl([10.8, 1, 11.5, 0]) } },
      { id: 'label-city', type: 'symbol', source: 'cities', maxzoom: 12.5, filter: ['any', ['==', ['get', 'r'], 1], ['all', ['==', ['get', 'r'], 2], ['>=', ['zoom'], 6.4]], ['>=', ['zoom'], 7.6]], layout: {
        'text-field': NM, 'text-font': ['match', ['get', 'r'], 1, ['literal', BOLD], ['literal', MED]], 'text-size': ts(zc('r', [[4, [[1, 12], 10]], [9, [[1, 15], 13]], [12, [[1, 17], 14]]], true)),
        'text-variable-anchor': ['right', 'left', 'top', 'bottom'], 'text-radial-offset': 0.6, 'text-justify': 'auto', 'text-padding': 2, 'symbol-sort-key': ['get', 'r'] },
        paint: { 'text-color': P.text, 'text-halo-color': P.halo, 'text-halo-width': 1.6 } }
    ];
    return { version: 8, name: 'sm-vietnam', glyphs: 'smglyph://{fontstack}/{range}', sources: sources, layers: lyr };
  }

  var mapOptions = {
    minZoom: 4.2, maxZoom: 16, maxPitch: 0, dragRotate: false, pitchWithRotate: false, touchPitch: false,
    renderWorldCopies: false, fadeDuration: 180, attributionControl: false, cooperativeGestures: false
  };

  var prepared = false;
  function prepare(maplibregl) {
    if (prepared || !maplibregl) return;
    prepared = true;
    try { maplibregl.addProtocol('smglyph', function () { return Promise.resolve({ data: new ArrayBuffer(0) }); }); } catch (e) { /* harmless */ }
  }
  /* every label glyph is drawn locally (TinySDF + the page font), not just CJK. MapLibre 4.7.1 internals. */
  function localGlyphs(map) {
    try {
      var gm = map.style && map.style.glyphManager;
      var proto = gm && Object.getPrototypeOf(gm);
      if (proto && typeof proto._doesCharSupportLocalGlyph === 'function' && !proto.__smAll) {
        proto._doesCharSupportLocalGlyph = function () { return !!this.localIdeographFontFamily; };
        proto.__smAll = true;
      }
      return !!(proto && proto.__smAll);
    } catch (e) { return false; }
  }

  /* ------------------------------------------------------------------ lazy loading */
  var loading = {};
  function vsrc(p) { var s = (SM.mapStyle.root || '') + p; try { if (SM._vsrc) s = SM._vsrc(s); } catch (e) { } return s; }
  function loadFile(key, path, cb) {
    if (SM.data.mapPack && SM.data.mapPack[key]) { if (cb) cb(); return; }
    if (loading[key]) { if (loading[key] !== 'done' && cb) loading[key].push(cb); return; }
    loading[key] = cb ? [cb] : [];
    var s = document.createElement('script');
    s.src = vsrc(path); s.async = true;
    s.onload = function () { var q = loading[key] || []; loading[key] = 'done'; q.forEach(function (f) { try { f(); } catch (e) { } }); };
    s.onerror = function () { loading[key] = null; };
    document.head.appendChild(s);
  }
  function intersects(a, b) { return a[0] <= b[2] && a[2] >= b[0] && a[1] <= b[3] && a[3] >= b[1]; }

  var bound = null;
  function attach(map, opts) {
    opts = opts || {};
    var M = meta();
    var st = { map: map, busy: opts.busy || function () { return false; }, started: false, q: [] };
    bound = st;
    function feed(names, getter) {
      names.forEach(function (n) { var so = map.getSource(n); if (so) { try { so.setData(getter(n)); } catch (e) { } } });
    }
    function pump() {
      if (!st.q.length) return;
      if (map.isMoving() || st.busy()) { setTimeout(pump, 160); return; }
      var f = st.q.shift();
      try { f(); } catch (e) { }
      if (st.q.length) setTimeout(pump, 60);
    }
    function queue(f) { st.q.push(f); if (st.q.length === 1) setTimeout(pump, 30); }
    function loadDetail() {
      if (LZ.detail || loading.detail === 'done') return;
      loadFile('detail', (M.files && M.files.detail) || 'data/map/detail.js', function () {
        LZ.detail = true;
        ['provinces', 'provBorders', 'natBorder', 'water', 'rivers', 'roads'].forEach(function (n) {
          queue(function () { feed([n], nat); if (n === 'provinces') reselect(map); });
        });
      });
    }
    function loadCity(key) {
      if (LZ.cities[key]) return;
      LZ.cities[key] = 'loading';
      loadFile('city:' + key, ((M.files && M.files.city) || 'data/map/city/{key}.js').replace('{key}', key), function () {
        LZ.cities[key] = true;
        CITY_SRC.forEach(function (n) { queue(function () { feed(['c-' + n], function () { return cityData(n); }); }); });
        if (SM.mapStyle.onCity) { try { SM.mapStyle.onCity(key); } catch (e) { } }
      });
    }
    function check() {
      var zz = map.getZoom();
      if (zz >= (M.detailFrom || 7.6) && st.started) loadDetail();
      if (zz < 9.2) return;
      var b = map.getBounds(), vb = [b.getWest(), b.getSouth(), b.getEast(), b.getNorth()];
      var C = M.cities || {};
      Object.keys(C).forEach(function (k) { if (intersects(vb, C[k].box)) loadCity(k); });
    }
    function start() {
      if (st.started) return;
      st.started = true;
      check();
      var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 1200); };
      idle(function () { loadDetail(); }, { timeout: 4000 });
    }
    function onStyle() { localGlyphs(map); }
    map.on('styledata', onStyle);
    onStyle();
    var last = 0;
    map.on('move', function () { var t = Date.now(); if (t - last > 400) { last = t; check(); } });
    map.on('moveend', check);
    map.on('load', function () { if (opts.detailDelay !== false) setTimeout(start, 600); });
    setTimeout(start, 6000);
    SM.mapStyle.start = start;
    SM.mapStyle.ensureCity = function (key) { loadCity(key); };
    return localGlyphs(map);
  }

  /* ------------------------------------------------------------------ selection + bounds */
  function reselect(map) {
    var c = current.selected;
    try { map.removeFeatureState({ source: 'provinces' }); } catch (e) { }
    if (c) { try { map.setFeatureState({ source: 'provinces', id: c }, { sel: true }); } catch (e) { } }
  }
  function select(map, code) {
    current.selected = code && /^\d\d$/.test(code) ? code : null;
    if (map && map.getSource && map.getSource('provinces')) reselect(map);
  }
  function hover(map, code) {
    if (!map || !map.getSource('provinces')) return;
    if (hover.last && hover.last !== code) { try { map.setFeatureState({ source: 'provinces', id: hover.last }, { hov: false }); } catch (e) { } }
    hover.last = code || null;
    if (code) { try { map.setFeatureState({ source: 'provinces', id: code }, { hov: true }); } catch (e) { } }
  }
  function areaBounds(code) {
    var M = meta();
    if (!code) return M.bounds || null;
    return (M.provBounds && M.provBounds[code]) || null;
  }
  /* which province is at a point (lng, lat) — ray casting over the base polygons */
  function provinceAt(lng, lat) {
    var A = nat('provinces').features;
    for (var i = 0; i < A.length; i++) {
      var b = areaBounds(A[i].properties.code);
      if (b && (lng < b[0] || lng > b[2] || lat < b[1] || lat > b[3])) continue;
      var g = A[i].geometry, polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
      for (var p = 0; p < polys.length; p++) {
        var inside = false;
        for (var r = 0; r < polys[p].length; r++) {
          var ring = polys[p][r];
          for (var a = 0, c = ring.length - 1; a < ring.length; c = a++) {
            var xi = ring[a][0], yi = ring[a][1], xj = ring[c][0], yj = ring[c][1];
            if (((yi > lat) !== (yj > lat)) && (lng < (xj - xi) * (lat - yi) / (yj - yi) + xi)) inside = !inside;
          }
        }
        if (inside) return A[i].properties.code;
      }
    }
    return null;
  }
  // the city detail file that covers a province (Hà Nội, TP.HCM, Đà Nẵng, Hải Phòng, Cần Thơ, Huế)
  function cityOf(code) {
    var C = meta().cities || {};
    for (var k in C) if (C[k].code === code) return k;
    return null;
  }

  SM.mapStyle = {
    root: SM.mapStyle && SM.mapStyle.root,
    fontFamily: FONT,
    palettes: PAL,
    mapOptions: mapOptions,
    prepare: prepare,
    build: build,
    attach: attach,
    select: select,
    hover: hover,
    selected: function () { return current.selected; },
    areaBounds: areaBounds,
    provinceAt: provinceAt,
    cityOf: cityOf,
    cityZoom: 11,
    setTheme: function (t) { current.theme = t === 'dark' ? 'dark' : 'light'; },
    start: function () { },
    ensureCity: function () { },
    onCity: null,
    lazyState: function () { return { detail: LZ.detail, cities: Object.keys(LZ.cities).filter(function (k) { return LZ.cities[k] === true; }) }; }
  };
})();
