/* Peta Keluar Sarang (Malaysia edition) — js/views/map.js (MAP)
   SM.views.map: a vector map of Malaysia (MapLibre GL JS, vendored; data baked into data/map/*.js — nothing is
   fetched from another site at runtime) + a state picker + filters + a list of places.
   Routes: #/map · #/map/CODE · #/map/CODE/KEY · #/map/all/KEY
     CODE = a 2-digit state code (data/areas.js, ISO 3166-2:MY), KEY = a program id, or "programId~index" for one
     location (program.js links "Lihat di peta" this way). #/map?simple=1 forces the simple map. No geolocation, ever.
   Engines: 'gl' = MapLibre (one instance per session; its element moves into each new frame, so coming back is
   instant). 'svg' = the flat SVG map from data/geo.js, used when WebGL is missing or MapLibre fails to load; the
   same SVG (states only) is the paper placeholder while MapLibre loads.
   Default view: Peninsular Malaysia and Borneo (Sabah, Sarawak, Labuan) together in their real places, with the
   South China Sea between them (no inset).
   Layout: phone / tablet (< 1100px): title, controls, then a Map | List switch over one pane. Desktop (>= 1100px):
   the map fills the left of the screen (sticky, full height) and the title, controls and list take the right column.
   Pins: HTML buttons (keyboard + screen reader reachable), the category's letter (SM.CATS[k].letter) in a flag of
   its colour; nearby pins merge into a numbered square that splits as you zoom in.
   No disputed claim line is drawn anywhere (data/map/style.js, data/geo.js). */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.views = SM.views || {};

  /* ------------------------------------------------------------------ strings */
  var STR = {
    'map.title': { en: 'Map', ms: 'Peta' },
    'map.h1': { en: 'Where to get help', ms: 'Tempat kamu boleh dapatkan bantuan' },
    'map.lead': { en: 'Pick your state to see offices and centres near you, with their phone numbers.', ms: 'Pilih negeri kamu untuk melihat pejabat dan pusat yang berdekatan, berserta nombor telefonnya.' },
    'map.area': { en: 'Showing', ms: 'Paparan' },
    'map.yours': { en: 'Your state', ms: 'Negeri kamu' },
    'map.yoursShort': { en: 'You', ms: 'Kamu' },
    'map.change': { en: 'Change', ms: 'Tukar' },
    'map.all': { en: 'All of Malaysia', ms: 'Seluruh Malaysia' },
    'map.allSub': { en: 'See the whole country', ms: 'Lihat seluruh negara di peta' },
    'map.backYours': { en: 'Back to {name}', ms: 'Kembali ke {name}' },
    'map.pick': { en: 'Choose a state or federal territory', ms: 'Pilih negeri atau wilayah persekutuan' },
    'map.search': { en: 'Name or short form (e.g. penang, kl, johor)', ms: 'Nama atau singkatan (cth: penang, kl, johor)' },
    'map.searchLabel': { en: 'Search states and federal territories', ms: 'Cari negeri dan wilayah persekutuan' },
    'map.noHit': { en: 'No match. Try another spelling.', ms: 'Tiada padanan. Cuba ejaan lain.' },
    'map.wasNamed': { en: 'matches “{old}”', ms: 'padan dengan “{old}”' },
    'map.selected': { en: 'Selected', ms: 'Dipilih' },
    'map.state': { en: 'State', ms: 'Negeri' },
    'map.ft': { en: 'Federal territory', ms: 'Wilayah persekutuan' },
    'map.mergedNote': { en: 'Malaysia has 13 states and 3 federal territories (Kuala Lumpur, Putrajaya and Labuan). Short names such as KL, Penang or Malacca also work in the search.', ms: 'Malaysia ada 13 negeri dan 3 wilayah persekutuan (Kuala Lumpur, Putrajaya dan Labuan). Nama pendek seperti KL, Penang atau Malacca juga boleh dicari.' },
    'map.catAll': { en: 'All', ms: 'Semua' },
    'map.filter': { en: 'Filter by type', ms: 'Tapis mengikut jenis' },
    'map.audLabel': { en: 'Who is it for', ms: 'Untuk siapa' },
    'map.aud.jr': { en: 'Form 1–3', ms: 'Ting. 1–3' },
    'map.aud.hs': { en: 'Form 4–5', ms: 'Ting. 4–5' },
    'map.aud.all': { en: 'Everyone', ms: 'Semua orang' },
    'map.jrNote': { en: 'Showing only places a lower secondary student (Form 1–3) can use.', ms: 'Hanya tempat yang boleh digunakan oleh pelajar menengah rendah (Tingkatan 1–3).' },
    'map.hsNote': { en: 'Showing only places an upper secondary student (Form 4–5) can use.', ms: 'Hanya tempat yang boleh digunakan oleh pelajar menengah atas (Tingkatan 4–5).' },
    'map.pane': { en: 'Show as', ms: 'Papar sebagai' },
    'map.paneMap': { en: 'Map', ms: 'Peta' },
    'map.paneList': { en: 'List', ms: 'Senarai' },
    'map.mapLabel': { en: 'Map of Malaysia. {name}', ms: 'Peta Malaysia. {name}' },
    'map.zoomIn': { en: 'Zoom in', ms: 'Zum masuk' },
    'map.zoomOut': { en: 'Zoom out', ms: 'Zum keluar' },
    'map.fit': { en: 'Show all of Malaysia', ms: 'Lihat seluruh Malaysia' },
    'map.fitShort': { en: 'All', ms: 'Semua' },
    'map.fitArea': { en: 'Show {name}', ms: 'Lihat {name}' },
    'map.north': { en: 'N', ms: 'U' },
    'map.unit': { en: 'places', ms: 'tempat' },
    'map.inArea': { en: 'In {name}', ms: 'Di {name}' },
    'map.near': { en: 'Other places you can use', ms: 'Tempat lain yang kamu boleh pergi' },
    'map.nearSub': { en: 'Closest first', ms: 'Yang paling dekat di atas' },
    'map.allList': { en: 'Places in Malaysia', ms: 'Tempat di seluruh Malaysia' },
    'map.noneInArea': { en: 'No office in {name} is listed yet. Look at the places below, or talk by phone.', ms: 'Belum ada pejabat di {name} dalam senarai. Lihat tempat di bawah, atau dapatkan bantuan melalui telefon.' },
    'map.toConsult': { en: 'Help you can get by phone', ms: 'Bantuan melalui telefon' },
    'map.none': { en: 'Nothing listed here yet', ms: 'Belum ada tempat di sini' },
    'map.noneBody': { en: 'Try another type, or another state.', ms: 'Cuba jenis lain, atau negeri lain.' },
    'map.resetCat': { en: 'Show everything', ms: 'Tunjuk semua' },
    'map.more': { en: 'Show {n} more', ms: 'Lihat {n} lagi' },
    'map.dist': { en: '~{d} km', ms: 'kira-kira {d} km' },
    'map.gmaps': { en: 'Open in Google Maps', ms: 'Buka dalam Google Maps' },
    'map.progPage': { en: 'About this support', ms: 'Tentang bantuan ini' },
    'map.details': { en: 'Details', ms: 'Butiran' },
    'map.hoursK': { en: 'Hours', ms: 'Waktu operasi' },
    'map.addrK': { en: 'Address', ms: 'Alamat' },
    'map.noteK': { en: 'Note', ms: 'Nota' },
    'map.call': { en: 'Call', ms: 'Telefon' },
    'map.free': { en: 'Free', ms: 'Percuma' },
    'map.notPinned': { en: 'Not on the map yet', ms: 'Belum ada di peta' },
    'map.notPinnedLong': { en: 'We could not confirm where this office is on the map. Use the address and call first.', ms: 'Kami belum dapat memastikan lokasi pejabat ini di peta. Guna alamatnya dan telefon dahulu.' },
    'map.aud.u18': { en: 'Under {n}', ms: 'Bawah {n} tahun' },
    'map.aud.upto': { en: 'Up to {n}', ms: 'Sehingga {n} tahun' },
    'map.aud.o': { en: '{n}+', ms: '{n} tahun ke atas' },
    'map.onMap': { en: 'Show on map', ms: 'Lihat di peta' },
    'map.onMapShort': { en: 'Map', ms: 'Peta' },
    'map.toList': { en: 'See in list', ms: 'Lihat dalam senarai' },
    'map.close': { en: 'Close', ms: 'Tutup' },
    'map.clusterBtn': { en: '{n} places (zoom in)', ms: '{n} tempat (zum masuk)' },
    'map.clusterHere': { en: '{n} places here', ms: '{n} tempat di sini' },
    'map.peekLabel': { en: 'Selected place', ms: 'Tempat yang dipilih' },
    'map.loading': { en: 'Preparing the map', ms: 'Menyediakan peta' },
    'map.simple': { en: 'Showing a simple map', ms: 'Memaparkan peta ringkas' },
    'map.skip': { en: 'Skip the map, go to the list', ms: 'Langkau peta, terus ke senarai' },
    'map.callShort': { en: 'Call before you go.', ms: 'Telefon dahulu sebelum pergi.' },
    'map.call1': { en: 'Call before you go: some places need an appointment, and hours change.', ms: 'Telefon dahulu sebelum pergi: ada tempat yang perlukan temu janji, dan waktu operasi boleh berubah.' },
    'map.privacy': { en: 'We never use your location. The state you pick stays on this phone only.', ms: 'Kami tidak pernah guna lokasi kamu. Negeri yang kamu pilih hanya disimpan dalam telefon ini.' },
    'map.layoutNote': { en: 'Peninsular Malaysia (left) and Sabah, Sarawak and Labuan on Borneo (right) are shown in their real places, with the South China Sea between them.', ms: 'Semenanjung Malaysia (kiri) serta Sabah, Sarawak dan Labuan di Borneo (kanan) ditunjukkan di tempat sebenar, dengan Laut China Selatan di antaranya.' },
    'map.about': { en: 'About this map', ms: 'Tentang peta ini' },
    'map.attr': { en: 'Boundaries: OCHA COD-AB (CC BY-IGO) · |© OpenMapTiles © OpenStreetMap contributors · |Natural Earth', ms: 'Sempadan: OCHA COD-AB (CC BY-IGO) · |© OpenMapTiles © penyumbang OpenStreetMap · |Natural Earth' },
    'map.attrSimple': { en: 'Boundaries: OCHA COD-AB (CC BY-IGO) · |Natural Earth', ms: 'Sempadan: OCHA COD-AB (CC BY-IGO) · |Natural Earth' },
    'map.source': { en: 'Map: state boundaries from OCHA / HDX "Malaysia – Subnational Administrative Boundaries" (COD-AB, 13 states and 3 federal territories), licence CC BY-IGO. Roads, rivers and place names © OpenStreetMap contributors (ODbL), via OpenFreeMap / © OpenMapTiles. Neighbouring countries: Natural Earth (public domain). Map engine: MapLibre GL JS (BSD-3-Clause). The whole map is stored in this app; nothing is loaded from other sites.', ms: 'Peta: sempadan negeri daripada OCHA / HDX "Malaysia – Subnational Administrative Boundaries" (COD-AB, 13 negeri dan 3 wilayah persekutuan), lesen CC BY-IGO. Jalan, sungai dan nama tempat © penyumbang OpenStreetMap (ODbL), melalui OpenFreeMap / © OpenMapTiles. Negara jiran: Natural Earth (domain awam). Enjin peta: MapLibre GL JS (BSD-3-Clause). Seluruh peta disimpan dalam aplikasi ini; tiada apa-apa dimuatkan dari laman lain.' },
    'map.addrCheck': { en: 'Addresses and hours checked on official pages ({date}).', ms: 'Alamat dan waktu operasi disemak di laman rasmi ({date}).' },
    'map.badArea': { en: 'That state was not found. Showing all of Malaysia.', ms: 'Negeri itu tidak dijumpai. Memaparkan seluruh Malaysia.' },
    'map.badPlace': { en: 'That place was not found. Pick one from the list.', ms: 'Tempat itu tidak dijumpai. Pilih satu daripada senarai.' },
    'map.r.north': { en: 'North', ms: 'Utara' },
    'map.r.central': { en: 'Central', ms: 'Tengah' },
    'map.r.south': { en: 'South', ms: 'Selatan' },
    'map.r.east': { en: 'East Coast', ms: 'Pantai Timur' },
    'map.r.borneo': { en: 'Sabah, Sarawak & Labuan', ms: 'Sabah, Sarawak dan Labuan' },
    'map.sea.melaka': { en: 'Strait of Malacca', ms: 'Selat Melaka' },
    'map.sea.scs': { en: 'South China Sea', ms: 'Laut China Selatan' },
    'map.sea.sulu': { en: 'Sulu Sea', ms: 'Laut Sulu' },
    'map.sea.sulawesi': { en: 'Celebes Sea', ms: 'Laut Sulawesi' }
  };
  if (SM.strings) SM.strings(STR);

  /* ------------------------------------------------------------------ helpers */
  function t(k, v) {
    var s = SM.t ? SM.t(k, v) : null;
    if (s && s !== k) return s;
    var e = STR[k]; s = e ? (e[lang()] || e.en) : k;
    return String(s).replace(/\{(\w+)\}/g, function (m, n) { return v && v[n] != null ? v[n] : ''; });
  }
  function lang() { try { return SM.lang ? SM.lang() : 'ms'; } catch (e) { return 'ms'; } }
  function tx(en, ms) { return lang() === 'en' ? en : ms; }
  function esc(s) { return SM.esc ? SM.esc(s) : String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function L(o) { if (o == null) return ''; if (SM.L) return SM.L(o); return typeof o === 'string' ? o : (o[lang()] || o.en || ''); }
  function icon(n, c) { return SM.icon ? SM.icon(n, c) : ''; }
  function ui() { return SM.ui || {}; }
  function arrow(dir) { return SM.ui && SM.ui.arrow ? SM.ui.arrow(dir) : '<span class="arrow" aria-hidden="true">→</span>'; }
  function geo() { return (SM.data && SM.data.geo) || null; }
  function prefList() { return (SM.data && SM.data.prefs) || []; }
  function prefBy(code) { var l = prefList(); for (var i = 0; i < l.length; i++) if (l[i] && l[i].code === code) return l[i]; return null; }
  function isCode(c) { return typeof c === 'string' && /^\d\d$/.test(c) && !!prefBy(c); }
  function provName(code) { var p = prefBy(code); return p ? (lang() === 'en' ? (p.en || p.short) : p.short) : ''; }
  function regions() { return (SM.data && SM.data.regions) || [{ key: 'north' }, { key: 'central' }, { key: 'south' }, { key: 'east' }, { key: 'borneo' }]; }
  function regionName(rg) { return rg && rg[lang()] ? rg[lang()] : t('map.r.' + rg.key); }
  function fold(s) {
    var U = SM.matchUtil;
    if (U && U.norm) return U.norm(s);
    s = String(s == null ? '' : s).toLowerCase();
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { }
    return s.replace(/[^a-z0-9]+/g, '');
  }
  function reduced() {
    try { if (SM.motion && SM.motion.reduced) return !!SM.motion.reduced(); } catch (e) { }
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function anim(el, kf, o) { try { return el && SM.motion && SM.motion.animate ? SM.motion.animate(el, kf, o) : (el && el.animate ? el.animate(kf, o) : null); } catch (e) { return null; } }
  function after(fn) { if (SM.motion && SM.motion.afterTransition) SM.motion.afterTransition(fn); else setTimeout(fn, 0); }
  function now() { return (window.performance && performance.now) ? performance.now() : Date.now(); }
  var raf = window.requestAnimationFrame ? function (f) { return requestAnimationFrame(f); } : function (f) { return setTimeout(f, 16); };
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function cssEsc(s) { return (window.CSS && CSS.escape) ? CSS.escape(s) : String(s).replace(/["\\]/g, '\\$&'); }
  function digits(n) { return String(n == null ? '' : n).replace(/[^\d+#*]/g, ''); }
  function telHref(n) { return 'tel:' + digits(n).replace(/#/g, '%23'); }
  function isFree(n) { return /^(1800|999$|112$)/.test(digits(n)); }
  function fmtTel(n) {
    var d = digits(n).replace(/^\+?60(?=[1-9])/, '0');
    if (/^011\d{8}$/.test(d)) return d.slice(0, 3) + '-' + d.slice(3, 7) + ' ' + d.slice(7);          // 011-2345 6789 (mobile)
    if (/^01\d{8}$/.test(d)) return d.slice(0, 3) + '-' + d.slice(3, 6) + ' ' + d.slice(6);           // 012-345 6789 (mobile)
    if (/^03\d{8}$/.test(d)) return d.slice(0, 2) + '-' + d.slice(2, 6) + ' ' + d.slice(6);           // 03-1234 5678 (Klang Valley)
    if (/^08\d{7}$/.test(d)) return d.slice(0, 3) + '-' + d.slice(3, 6) + ' ' + d.slice(6);           // 088-123 456 (Sabah, Sarawak)
    if (/^0[4-9]\d{7}$/.test(d)) return d.slice(0, 2) + '-' + d.slice(2, 5) + ' ' + d.slice(5);       // 04-123 4567
    if (/^1[38]00\d{6}$/.test(d)) return d.slice(0, 1) + '-' + d.slice(1, 4) + '-' + d.slice(4, 6) + '-' + d.slice(6);   // 1-800-88-1234
    return String(n);
  }
  function store(k, v) { if (!SM.store) return null; try { if (arguments.length > 1) { SM.store.set(k, v); return v; } return SM.store.get(k, null); } catch (e) { return null; } }
  function km(lat1, lng1, lat2, lng2) {
    var R = 6371, r = Math.PI / 180, dLat = (lat2 - lat1) * r, dLng = (lng2 - lng1) * r;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(a));
  }
  function gmaps(loc) { return 'https://www.google.com/maps/search/?api=1&query=' + loc.lat + ',' + loc.lng; }
  var wideMq = window.matchMedia ? window.matchMedia('(min-width: 1100px)') : null;
  function wide() { return wideMq ? wideMq.matches : window.innerWidth >= 1100; }
  function theme() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function bigText() { try { return !!(SM.state && SM.state.settings && SM.state.settings.big); } catch (e) { return false; } }
  function catKeys() { return SM.CAT_ORDER || ['housing', 'money', 'education', 'work', 'procedures', 'consult']; }
  function catLabel(k) { var c = SM.CATS && SM.CATS[k]; return c ? L(c.name) : k; }
  function catLetter(k) { var c = SM.CATS && SM.CATS[k]; return c && c.letter ? c.letter : '•'; }
  function mineCode() { var m = SM.state && SM.state.answers && SM.state.answers.area; return isCode(m) ? m : null; }
  function isJunior() { try { return SM.isJunior ? !!SM.isJunior() : false; } catch (e) { return false; } }
  function meta() { return (SM.data && SM.data.mapMeta) || {}; }

  /* who can use a record: lower secondary (Form 1–3), upper secondary (Form 4–5) — same rule as match.js */
  function jrOk(p) {
    var U = SM.matchUtil; if (U && U.jrOk) { try { return !!U.jrOk(p); } catch (e) { } }
    var f = (p && p.for) || {}, st = f.stages || [], ag = f.age || null, aMin = ag && ag.min != null ? ag.min : null;
    if (aMin != null && aMin > 15) return false;
    if (st.indexOf('jhs12') !== -1 || st.indexOf('jhs3') !== -1) return true;
    if (st.length) return false;
    return aMin == null || aMin <= 14;
  }
  function hsOk(p) {
    var f = (p && p.for) || {}, st = f.stages || [], ag = f.age || null;
    if (st.indexOf('hs12') !== -1 || st.indexOf('hs3') !== -1) return true;
    if (st.length) return false;
    if (ag && ag.min != null && ag.min > 18) return false;
    if (ag && ag.max != null && ag.max < 15) return false;
    return true;
  }
  function audOf(r) {
    var ag = r.p.for && r.p.for.age;
    if (ag && ag.max != null && ag.max <= 22) return ag.max < 18 ? t('map.aud.u18', { n: ag.max + 1 }) : t('map.aud.upto', { n: ag.max });
    if (ag && ag.min != null && ag.min >= 15) return t('map.aud.o', { n: ag.min });
    return null;
  }

  /* ------------------------------------------------------------------ state */
  var S = {
    code: null, cat: null, aud: null, focus: null, showAll: false, pane: 'map',
    engine: null, forceSvg: false, root: null, frame: null, gen: 0, off: null, bad: null
  };
  var savedCat = store('mapCat'); if (savedCat && SM.CATS && SM.CATS[savedCat]) S.cat = savedCat;
  var savedAud = store('mapAud'); if (savedAud === 'jr' || savedAud === 'hs' || savedAud === 'all') S.aud = savedAud;
  var savedPane = store('mapPane'); if (savedPane === 'list') S.pane = 'list';
  function hsUser() { var a = SM.state && SM.state.answers || {}; return a.stage === 'hs12' || a.stage === 'hs3'; }
  function aud() { return S.aud || (isJunior() ? 'jr' : hsUser() ? 'hs' : 'all'); }
  function passAud(r) { var a = aud(); return a === 'jr' ? r.jr : a === 'hs' ? r.hs : true; }
  function catMatch(r) { return (!S.cat || r.cat === S.cat || (r.p.cat || []).indexOf(S.cat) !== -1) && passAud(r); }

  /* ------------------------------------------------------------------ data */
  function eligible(p, code) {
    if (!code) return true;
    var U = SM.matchUtil;
    if (U && U.usableIn) { try { return U.usableIn(p, code) !== false; } catch (e) { } }
    var ar = ((p.for && p.for.areas) || []).map(String);
    if (p.basis === 'pref' && p.pref && p.pref !== code) return false;
    return !ar.length || ar.indexOf(code) !== -1;
  }
  // inside the map's world (Malaysia + the sea around it)
  function onMap(lat, lng) { return lng >= 99 && lng <= 120 && lat >= 0.5 && lat <= 8; }
  var LOCS = null, LOCS_N = -1;
  function allLocations() {
    var progs = (SM.data && SM.data.programs) || [];
    if (LOCS && LOCS_N === progs.length) return LOCS;
    var out = [];
    progs.forEach(function (p) {
      if (!p) return;
      var jr = jrOk(p), hs = hsOk(p), rp = p.pref || null;
      (p.locations || []).forEach(function (loc, i) {
        if (!loc) return;
        var ll = typeof loc.lat === 'number' && typeof loc.lng === 'number' && isFinite(loc.lat) && isFinite(loc.lng) && onMap(loc.lat, loc.lng);
        var pc = String(loc.pref || loc.area || rp || '');
        out.push({ key: p.id + '~' + i, p: p, loc: loc, i: i, cat: (p.cat && p.cat[0]) || 'procedures', pref: isCode(pc) ? pc : null, hasLL: ll, jr: jr, hs: hs });
      });
    });
    LOCS = out; LOCS_N = progs.length;
    return out;
  }
  function inScope(code) { return allLocations().filter(function (r) { return eligible(r.p, code); }); }
  function byKey(key) { var l = allLocations(); for (var i = 0; i < l.length; i++) if (l[i].key === key) return l[i]; return null; }
  function pinRecords() { return inScope(S.code).filter(function (r) { return r.hasLL && catMatch(r); }); }
  function findFocusKey(id) {
    if (!id) return null;
    var l = allLocations();
    for (var i = 0; i < l.length; i++) if (l[i].key === id) return id;
    var c = l.filter(function (r) { return r.p.id === id; });
    if (!c.length) return null;
    var inA = c.filter(function (r) { return r.pref === S.code && r.hasLL; });
    return (inA[0] || c.filter(function (r) { return r.hasLL; })[0] || c[0]).key;
  }
  function centerOf(code) {
    var b = (meta().provBounds || {})[code];
    var g = geo(), lp = g && g.labels && g.labels[code];
    if (lp && g.unproject) return g.unproject(lp[0], lp[1]);
    return b ? { lng: (b[0] + b[2]) / 2, lat: (b[1] + b[3]) / 2 } : null;
  }
  function locTitle(r) {
    var p = r.p, loc = r.loc, pn = L(p.name);
    if (lang() === 'en') {
      var multi = (p.locations || []).length > 1 && r.pref;
      return { text: pn + (multi && pn.indexOf(provName(r.pref)) === -1 ? ' – ' + provName(r.pref) : ''), sub: loc.name && loc.name !== pn ? loc.name : '' };
    }
    var nm = loc.name || pn;
    return { text: nm, sub: pn && nm.indexOf(pn) === -1 && pn.indexOf(nm) === -1 ? pn : '' };
  }

  /* ------------------------------------------------------------------ route */
  function routeArgs(args) {
    var h = (location.hash || '').replace(/^#\/?/, '').split('?')[0];
    var parts = h.split('/').filter(Boolean).map(function (s) { try { return decodeURIComponent(s); } catch (e) { return s; } });
    if (parts[0] === 'map') return parts.slice(1);
    return args || [];
  }
  function setHash() {
    if (!/^#\/map(\/|$|\?)/.test(location.hash || '') || !S.root || !S.root.isConnected) return;
    var q = (location.hash.split('?')[1] || '');
    var h = '#/map' + (S.code ? '/' + S.code : (S.focus || mineCode() ? '/all' : '')) + (S.focus ? '/' + encodeURIComponent(S.focus) : '') + (q ? '?' + q : '');
    if (location.hash === h) return;
    if (typeof SM.replaceHash === 'function') { try { if (SM.replaceHash(h)) return; } catch (e) { } }
    try { history.replaceState(history.state, '', h); } catch (e) { }
    if (location.hash === h && SM.route && typeof SM.route.hash === 'string') SM.route.hash = h;
  }

  /* ================================================================== render */
  function render(args, query) {
    var a = routeArgs(args);
    S.bad = null;
    S.forceSvg = !!(query && (query.simple === '1' || query.simple === ''));
    var code = a[0];
    if (code === 'all') code = null;
    else if (!isCode(code)) { S.bad = code ? 'area' : null; code = code ? null : mineCode(); }
    if (code !== S.code) S.showAll = false;
    S.code = code;
    S.engine = S.forceSvg ? 'svg' : (S.engine === 'svg' && GL.state !== 'failed' && hasWebGL() ? null : S.engine);
    if (S.engine == null) S.engine = hasWebGL() ? 'gl' : 'svg';
    S.focus = a[1] ? findFocusKey(a[1]) : null;
    if (a[1] && !S.focus && !S.bad) S.bad = 'place';
    if (S.focus) {
      var fr = byKey(S.focus);
      if (fr && !catMatch(fr)) { S.cat = null; if (!passAud(fr)) S.aud = 'all'; }
      if (fr && fr.hasLL) S.pane = 'map';
    }
    return '<div class="m-layout" data-pane="' + S.pane + '">' +
        '<div class="m-top">' +
          '<header class="m-head"><h1 class="m-title">' + esc(t('map.h1')) + '</h1>' +
            '<p class="m-lead">' + esc(t('map.lead')) + '</p></header>' +
          '<div class="m-controls" id="m-controls">' + controlsHtml() + '</div>' +
          '<a class="m-skip" href="#m-list" data-act="map-skip">' + esc(t('map.skip')) + '</a>' +
        '</div>' +
        mapShellHtml() +
        '<div class="m-panel" id="m-panel">' +
          '<div id="m-list" class="m-list" tabindex="-1">' + listHtml() + '</div>' +
          '<p class="sr-only" role="status" id="m-status"></p>' +
          footHtml() +
        '</div>' +
      '</div>';
  }

  function controlsHtml() {
    var U = ui(), mine = mineCode(), isMine = !!mine && S.code === mine;
    var picker = '<button type="button" class="m-picker" data-act="map-pick" aria-haspopup="dialog">' +
      '<span class="m-picker-k">' + esc(isMine ? t('map.yours') : t('map.area')) + '</span>' +
      '<span class="m-picker-v">' + esc(S.code ? provName(S.code) : t('map.all')) + '</span>' +
      '<span class="m-picker-go"><span>' + esc(t('map.change')) + '</span>' + icon('chevron-down') + '</span></button>';
    var back = mine && !isMine ? '<button type="button" class="m-back-mine" data-act="map-area" data-code="' + esc(mine) + '">' + arrow('l') + '<span>' + esc(t('map.backYours', { name: provName(mine) })) + '</span></button>' : '';
    var au = aud();
    var audSeg = U.seg ? '<div class="m-aud">' + U.seg([
      { label: t('map.aud.jr'), value: 'jr', pressed: au === 'jr' },
      { label: t('map.aud.hs'), value: 'hs', pressed: au === 'hs' },
      { label: t('map.aud.all'), value: 'all', pressed: au === 'all' }
    ], { act: 'map-aud', label: t('map.audLabel') }) + '</div>' : '';
    // the counts are the places INSIDE the chosen state (or the whole country)
    var scope = inScope(S.code).filter(passAud).filter(function (r) { return !S.code || r.pref === S.code; });
    var counts = {}; scope.forEach(function (r) { counts[r.cat] = (counts[r.cat] || 0) + 1; });
    var chips = [];
    if (U.chip) {
      chips.push(U.chip(t('map.catAll'), { act: 'map-cat', pressed: !S.cat, attrs: 'data-cat=""', count: scope.length }));
      catKeys().forEach(function (k) {
        if (!counts[k] && S.cat !== k) return;
        chips.push(U.chip(catLabel(k), { act: 'map-cat', pressed: S.cat === k, cat: k, count: counts[k] || 0, attrs: 'data-cat="' + esc(k) + '"' }));
      });
    }
    var pane = U.seg ? '<div class="m-pane">' + U.seg([
      { label: t('map.paneMap'), value: 'map', pressed: S.pane === 'map', icon: 'map' },
      { label: t('map.paneList'), value: 'list', pressed: S.pane === 'list', icon: 'list' }
    ], { act: 'map-pane', label: t('map.pane') }) + '</div>' : '';
    return '<div class="m-area">' + picker + back + '</div>' + audSeg +
      '<div class="chips-scroll m-cats" role="group" aria-label="' + esc(t('map.filter')) + '">' + chips.join('') + '</div>' + pane;
  }

  /* the frame: GL slot + placeholder / simple SVG + furniture */
  function mapShellHtml() {
    var label = t('map.mapLabel', { name: S.code ? provName(S.code) : t('map.all') });
    var glReady = GL.state === 'ready' && S.engine === 'gl';
    var svg = glReady ? '' : svgHtml(S.engine !== 'svg');
    var loading = (!glReady && S.engine !== 'svg') ?
      '<div class="m-load" aria-hidden="true"><i class="m-load-bar"></i><span class="m-load-t">' + esc(t('map.loading')) + '</span></div>' : '';
    var attr = String(S.engine === 'svg' ? t('map.attrSimple') : t('map.attr')).split('|').map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('');
    var areaBtn = S.code ? '<button type="button" class="m-zbtn m-zarea" data-act="map-fit-area" aria-label="' + esc(t('map.fitArea', { name: provName(S.code) })) + '" title="' + esc(t('map.fitArea', { name: provName(S.code) })) + '">' + icon('pin') + '</button>' : '';
    return '<section class="m-mapwrap' + (S.engine === 'svg' ? ' is-svg' : '') + '" aria-label="' + esc(label) + '">' +
      '<div class="m-map" id="m-map">' +
        svg +
        '<div class="m-gl-slot"></div>' +
        '<div class="m-labels" aria-hidden="true"></div>' +
        '<div class="m-pins"></div>' +
        '<div class="m-zoom">' +
          '<button type="button" class="m-zbtn" data-act="map-zoom" data-dir="in" aria-label="' + esc(t('map.zoomIn')) + '" title="' + esc(t('map.zoomIn')) + '">' + icon('plus') + '</button>' +
          '<button type="button" class="m-zbtn" data-act="map-zoom" data-dir="out" aria-label="' + esc(t('map.zoomOut')) + '" title="' + esc(t('map.zoomOut')) + '">' + icon('minus') + '</button>' +
          '<button type="button" class="m-zbtn m-zfit" data-act="map-fit" aria-label="' + esc(t('map.fit')) + '" title="' + esc(t('map.fit')) + '"><span aria-hidden="true">MY</span></button>' +
          areaBtn +
        '</div>' +
        '<div class="m-furn" aria-hidden="true"><span class="m-north"><i></i><b>' + esc(t('map.north')) + '</b></span>' +
          '<span class="m-scale"><i class="m-scale-bar"></i><b class="m-scale-t"></b></span></div>' +
        '<div class="m-attr">' + attr + '</div>' +
        (S.engine === 'svg' ? '<div class="m-simple">' + esc(t('map.simple')) + '</div>' : '') +
        loading +
        '<div class="m-peek" id="m-peek" hidden></div>' +
      '</div></section>';
  }

  /* ------------------------------------------------------------------ list */
  function telHtml(num, label) {
    if (!num) return '';
    var free = isFree(num);
    return '<a class="m-tel" href="' + esc(telHref(num)) + '">' +
      '<span class="m-tel-main">' + (label || free ? '<span class="m-tel-k">' + (label ? '<span>' + esc(label) + '</span>' : '') + (free ? '<span class="m-tel-free">' + esc(t('map.free')) + '</span>' : '') + '</span>' : '') +
      '<span class="m-tel-n num">' + esc(fmtTel(num)) + '</span></span>' +
      '<span class="m-tel-go">' + icon('phone') + '<span>' + esc(t('map.call')) + '</span></span></a>';
  }
  function rowId(key) { return 'mloc-' + String(key).replace(/[^\w-]/g, '_'); }
  function rowHtml(r, dist) {
    var p = r.p, loc = r.loc, U = ui(), nm = locTitle(r);
    var meta = [];
    if (r.pref && (!S.code || r.pref !== S.code)) meta.push('<span>' + esc(provName(r.pref)) + '</span>');
    var au = audOf(r); if (au) meta.push('<span>' + esc(au) + '</span>');
    if (dist != null) meta.push('<span class="num">' + esc(t('map.dist', { d: dist < 10 ? dist.toFixed(1) : Math.round(dist) })) + '</span>');
    if (!r.hasLL) meta.push('<span class="m-loc-np">' + esc(t('map.notPinned')) + '</span>');
    var pinBtn = r.hasLL ? '<button type="button" class="m-loc-pin" data-act="map-show" data-key="' + esc(r.key) + '" aria-label="' + esc(t('map.onMap') + ': ' + nm.text) + '">' + icon('pin') + '<span aria-hidden="true">' + esc(t('map.onMapShort')) + '</span></button>' : '';
    var phone = loc.phone || (p.contact && p.contact.phone) || null;
    var kv = function (k, v) { return v ? '<p class="m-loc-kv"><span class="m-k">' + esc(k) + '</span><span>' + esc(v) + '</span></p>' : ''; };
    var acts = '<div class="btn-row m-loc-acts">' +
      (r.hasLL && U.button ? U.button(t('map.gmaps'), { href: gmaps(loc), variant: 'secondary', size: 'sm', external: true }) : '') +
      (U.button ? U.button(t('map.progPage'), { href: '#/p/' + encodeURIComponent(p.id), variant: 'text', size: 'sm', arrow: true }) : '') + '</div>';
    var body = kv(t('map.addrK'), loc.addr) + kv(t('map.hoursK'), L(loc.hours)) + kv(t('map.noteK'), L(loc.note)) +
      (!r.hasLL ? '<p class="m-loc-npl">' + esc(t('map.notPinnedLong')) + '</p>' : '') + acts;
    return '<article class="m-loc' + (S.focus === r.key ? ' is-focus' : '') + '" id="' + rowId(r.key) + '" data-key="' + esc(r.key) + '">' +
      (U.catIcon ? U.catIcon(r.cat, 'sm') : '') +
      '<div class="m-loc-main">' +
        '<div class="m-loc-head"><div class="m-loc-titles"><h3 class="m-loc-name">' + esc(nm.text) + '</h3>' +
          (nm.sub ? '<p class="m-loc-sub">' + esc(nm.sub) + '</p>' : '') +
          (meta.length ? '<p class="m-loc-meta">' + meta.join('<i aria-hidden="true"></i>') + '</p>' : '') + '</div>' + pinBtn + '</div>' +
        telHtml(phone, null) +
        '<details class="m-more"' + (S.focus === r.key ? ' open' : '') + '><summary><span>' + esc(t('map.details')) + '</span></summary><div class="m-more-body">' + body + '</div></details>' +
      '</div></article>';
  }
  function countHtml(n) { return '<span class="m-count"><b class="num">' + n + '</b><span>' + esc(t('map.unit')) + '</span></span>'; }
  function head(title, n, id, sub) {
    var U = ui();
    if (U.sectionHeader) return U.sectionHeader(title, { id: id, sub: sub, action: n != null ? countHtml(n) : '', reveal: false });
    return '<h2 id="' + id + '">' + esc(title) + '</h2>';
  }
  function byCat(x, y) {
    var o = catKeys();
    return (o.indexOf(x.cat) - o.indexOf(y.cat)) || ((y.hasLL ? 1 : 0) - (x.hasLL ? 1 : 0)) || String(locTitle(x).text).localeCompare(String(locTitle(y).text), 'ms');
  }
  function listHtml() {
    var U = ui();
    var list = inScope(S.code).filter(catMatch);
    var au = aud();
    var note = au === 'jr' ? '<p class="m-audnote">' + esc(t('map.jrNote')) + '</p>' : au === 'hs' ? '<p class="m-audnote">' + esc(t('map.hsNote')) + '</p>' : '';
    if (!list.length) {
      return note + (U.empty ? U.empty(t('map.none'), t('map.noneBody'), S.cat && U.button ? U.button(t('map.resetCat'), { act: 'map-cat', variant: 'secondary', attrs: 'data-cat=""' }) : '', { illus: 'map-empty' }) : '');
    }
    var html = '';
    if (S.code) {
      var name = provName(S.code);
      var inA = list.filter(function (r) { return r.pref === S.code; }).sort(byCat);
      var c = centerOf(S.code);
      var others = list.filter(function (r) { return r.pref !== S.code; }).map(function (r) {
        return { r: r, d: c && r.hasLL ? km(c.lat, c.lng, r.loc.lat, r.loc.lng) : null };
      }).sort(function (x, y) { return (x.d == null ? 1e9 : x.d) - (y.d == null ? 1e9 : y.d); });
      html += '<section class="m-group" aria-labelledby="m-g1">' + head(t('map.inArea', { name: name }), inA.length, 'm-g1') + note;
      html += inA.length ? '<div class="m-locs">' + inA.map(function (r) { return rowHtml(r, null); }).join('') + '</div>' :
        (U.callout ? U.callout(esc(t('map.noneInArea', { name: name })) + ' <a href="#/find/cat/consult">' + esc(t('map.toConsult')) + '</a>', 'info') : '');
      html += '</section>';
      if (others.length) {
        var fi = -1; others.forEach(function (o, i) { if (o.r.key === S.focus) fi = i; });
        var n = S.showAll ? others.length : Math.max(6, fi + 1);
        html += '<section class="m-group" aria-labelledby="m-g2">' + head(t('map.near'), others.length, 'm-g2', t('map.nearSub')) +
          '<div class="m-locs">' + others.slice(0, n).map(function (o) { return rowHtml(o.r, o.d); }).join('') + '</div>' +
          (others.length > n && U.button ? '<div class="m-more-wrap">' + U.button(t('map.more', { n: others.length - n }), { act: 'map-more', variant: 'secondary', block: true, icon: 'chevron-down' }) + '</div>' : '') +
          '</section>';
      }
      return html;
    }
    // all of Malaysia: by region, then by state (each state head picks it)
    html += '<section class="m-group" aria-labelledby="m-g1">' + head(t('map.allList'), list.length, 'm-g1') + note;
    var none = list.filter(function (r) { return !r.pref; });
    regions().forEach(function (rg) {
      var codes = prefList().filter(function (p) { return p.region === rg.key; }).map(function (p) { return p.code; });
      var out = '';
      codes.forEach(function (pc) {
        var rows = list.filter(function (r) { return r.pref === pc; }).sort(byCat);
        if (!rows.length) return;
        out += '<div class="m-subgroup"><h4 class="m-subhead"><button type="button" class="m-subhead-btn" data-act="map-area" data-code="' + esc(pc) + '">' +
          '<span>' + esc(provName(pc)) + '</span><span class="m-subhead-n num">' + rows.length + '</span>' + arrow('r') + '</button></h4>' +
          '<div class="m-locs">' + rows.map(function (r) { return rowHtml(r, null); }).join('') + '</div></div>';
      });
      if (out) html += '<h3 class="m-region">' + esc(regionName(rg)) + '</h3>' + out;
    });
    if (none.length) html += '<div class="m-locs">' + none.sort(byCat).map(function (r) { return rowHtml(r, null); }).join('') + '</div>';
    return html + '</section>';
  }
  function footHtml() {
    var date = SM.updated ? (SM.fmtDate ? SM.fmtDate(SM.updated) : SM.updated) : '';
    return '<footer class="m-foot"><p class="m-foot-call">' + esc(t('map.callShort')) + '</p>' +
      '<details class="m-more m-about"><summary><span>' + esc(t('map.about')) + '</span></summary><div class="m-more-body">' +
      '<ul class="bullets m-foot-list"><li>' + esc(t('map.call1')) + '</li><li>' + esc(t('map.privacy')) + '</li><li>' + esc(t('map.mergedNote')) + '</li><li>' + esc(t('map.layoutNote')) + '</li></ul>' +
      '<p class="m-foot-src">' + esc(t('map.source')) + (date ? '<br>' + esc(t('map.addrCheck', { date: date })) : '') + '</p>' +
      '</div></details></footer>';
  }

  /* ================================================================== pins (both engines) */
  /* P.project(lng, lat) -> [x, y] in frame pixels (or null off screen); pins closer than 30px merge (greedy pass) */
  var P = { el: null, list: [], sig: '', raf: 0, project: null, maxed: function () { return false; } };
  function clusterize(recs, project) {
    var pts = [];
    recs.forEach(function (r) { var xy = project(r.loc.lng, r.loc.lat); if (xy) pts.push({ r: r, x: xy[0], y: xy[1] }); });
    var R = 30, out = [];
    // focused place first, so it is never swallowed by a cluster centred elsewhere
    pts.sort(function (a, b) { return (b.r.key === S.focus) - (a.r.key === S.focus) || a.y - b.y; });
    pts.forEach(function (pt) {
      for (var i = 0; i < out.length; i++) {
        var c = out[i];
        if (Math.abs(c.x - pt.x) < R && Math.abs(c.y - pt.y) < R) {
          c.m.push(pt.r); return;
        }
      }
      out.push({ x: pt.x, y: pt.y, m: [pt.r] });
    });
    out.forEach(function (c) { c.key = c.m.length === 1 ? c.m[0].key : 'c:' + c.m.map(function (r) { return r.key; }).sort().join('|'); });
    return out;
  }
  function pinHtml(c) {
    if (c.m.length === 1) {
      var r = c.m[0];
      return '<span class="m-pin-in"><span class="m-pin-mark cat-' + esc(r.cat) + '" aria-hidden="true">' + esc(catLetter(r.cat)) + '</span></span>';
    }
    var cats = {}; c.m.forEach(function (r) { cats[r.cat] = (cats[r.cat] || 0) + 1; });
    var mix = catKeys().filter(function (k) { return cats[k]; }).map(function (k) { return '<i class="cat-' + k + '" style="flex:' + cats[k] + '"></i>'; }).join('');
    return '<span class="m-pin-in"><span class="m-pin-mark" aria-hidden="true"><b>' + c.m.length + '</b><span class="m-mix">' + mix + '</span></span></span>';
  }
  function pinLabel(c) {
    if (c.m.length > 1) return t('map.clusterBtn', { n: c.m.length });
    var r = c.m[0]; return locTitle(r).text + ' (' + catLabel(r.cat) + ')';
  }
  function pinsLayout(drop) {
    var el = P.el; if (!el || !P.project) return;
    var cl = clusterize(pinRecords(), P.project);
    var sig = cl.map(function (c) { return c.key; }).join(',');
    if (sig !== P.sig) {
      var old = {}; Array.prototype.forEach.call(el.children, function (b) { old[b.getAttribute('data-key')] = b; });
      var frag = document.createDocumentFragment(), fresh = [];
      cl.forEach(function (c) {
        var b = old[c.key];
        if (b) { delete old[c.key]; } else {
          b = document.createElement('button');
          b.type = 'button';
          b.className = 'm-pin' + (c.m.length > 1 ? ' m-cluster' + (c.m.length > 9 ? ' is-big' : '') : '');
          b.setAttribute('data-act', 'map-pin');
          b.setAttribute('data-key', c.key);
          b.setAttribute('aria-label', pinLabel(c));
          b.innerHTML = pinHtml(c);
          fresh.push(b);
        }
        frag.appendChild(b);
      });
      el.textContent = '';
      el.appendChild(frag);
      P.sig = sig;
      if ((drop || fresh.length) && !reduced()) {
        fresh.slice(0, 14).forEach(function (b, i) {
          anim(b.firstElementChild, [{ transform: 'translateY(-14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, delay: drop ? i * 24 : 0, easing: 'cubic-bezier(0.2, 0.9, 0.3, 1.2)', fill: 'backwards' });
        });
      }
    }
    P.list = cl;
    var kids = el.children;
    for (var i = 0; i < cl.length && i < kids.length; i++) {
      var c = cl[i], b = kids[i];
      b.style.transform = 'translate(' + Math.round(c.x) + 'px,' + Math.round(c.y) + 'px)';
      var sel = !!S.focus && c.m.some(function (r) { return r.key === S.focus; });
      b.classList.toggle('is-sel', sel);
      if (sel) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      b.style.zIndex = sel ? 20 : String(Math.round(c.y));
    }
    el.classList.toggle('has-sel', !!S.focus);
  }
  function pinsSchedule() { if (P.raf) return; P.raf = raf(function () { P.raf = 0; pinsLayout(false); }); }
  function clusterOf(key) { for (var i = 0; i < P.list.length; i++) if (P.list[i].key === key) return P.list[i]; return null; }

  /* ================================================================== MapLibre */
  var GL = { state: 'idle', map: null, el: null, key: '', code: undefined, err: 0 };
  var webgl = null;
  function hasWebGL() {
    if (webgl != null) return webgl;
    try {
      var c = document.createElement('canvas');
      webgl = !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) { webgl = false; }
    return webgl;
  }
  function libReady() { return !!(window.maplibregl && SM.mapStyle && SM.data && SM.data.mapMeta); }
  function loadLib() {
    if (libReady()) return Promise.resolve(window.maplibregl);
    if (SM.loadMapLib) return SM.loadMapLib();
    return Promise.reject(new Error('no loader'));
  }
  function fontsReady() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var all = Promise.all([document.fonts.load('500 16px "Be Vietnam Pro"', 'Kuala Lumpur'), document.fonts.load('700 16px "Be Vietnam Pro"', 'Kuala Lumpur'), document.fonts.load('400 16px "Noto Sans"', 'Kuala Lumpur')]).catch(function () { });
    return Promise.race([all, new Promise(function (r) { setTimeout(r, 1500); })]);
  }
  function styleKey() { return lang() + '|' + theme() + '|' + (bigText() ? 1 : 0); }
  function styleOpts() { return { lang: lang(), theme: theme(), big: bigText(), selected: S.code }; }
  function allBounds() { var m = meta(); return m.bounds || [99.64, 0.86, 119.27, 7.38]; }
  function targetBounds() { return (S.code && SM.mapStyle && SM.mapStyle.areaBounds(S.code)) || allBounds(); }
  function pads() {
    var el = GL.el || (S.frame && S.frame.querySelector('.m-gl-slot')), w = el ? el.clientWidth : 400, h = el ? el.clientHeight : 400;
    var p = { top: Math.min(48, h * 0.08), bottom: Math.min(44, h * 0.08), left: Math.min(28, w * 0.06), right: Math.min(72, w * 0.16) };
    // the whole country is wide (peninsula + Borneo): even side margins, room for the city names on the west coast
    if (!S.code && !S.focus) { p.left = p.right = Math.min(64, w * 0.11); }
    if (peekOpen()) { var pc = peekEl().firstElementChild; p.bottom += Math.min(pc ? pc.offsetHeight + 12 : 200, h * 0.55); }
    return p;
  }
  function minZoomFor(w, h) {
    var mb = meta().maxBounds || [82, -24, 138, 30];
    function my(lat) { var s = Math.sin(lat * Math.PI / 180); return Math.log((1 + s) / (1 - s)) / 2; }
    var zx = Math.log(360 * w / (512 * (mb[2] - mb[0]))) / Math.LN2;
    var zy = Math.log(2 * Math.PI * h / (512 * (my(mb[3]) - my(mb[1])))) / Math.LN2;
    return clamp(Math.max(zx, zy, 3), 3, 6);
  }
  function glMinZoom() {
    var m = GL.map; if (!m) return;
    var c = m.getContainer(), z = minZoomFor(c.clientWidth || 300, c.clientHeight || 300);
    // never below what shows the whole country (peninsula + Borneo)
    try { var cam = m.cameraForBounds(allBounds(), { padding: pads() }); if (cam && cam.zoom < z) z = Math.max(2.6, cam.zoom - 0.05); } catch (e) { }
    m.setMinZoom(z);
  }
  function glCamera(o) {
    o = o || {};
    var m = GL.map; if (!m) return;
    var b = targetBounds(), opts = { padding: pads(), maxZoom: S.code ? 10.5 : 8 };
    try {
      if (o.instant || reduced()) m.fitBounds(b, Object.assign(opts, { animate: false }));
      else m.fitBounds(b, Object.assign(opts, { duration: o.duration || 900, curve: 1.42, essential: true }));
    } catch (e) { }
  }
  function glFocusCamera(key, o) {
    var r = byKey(key), m = GL.map; if (!r || !r.hasLL || !m) return;
    o = o || {};
    var z = Math.max(m.getZoom(), o.zoom || 12.5);
    var p = pads(), off = [(p.left - p.right) / 2, (p.top - p.bottom) / 2];
    var opts = { center: [r.loc.lng, r.loc.lat], zoom: z, offset: off };
    if (o.instant || reduced()) { m.jumpTo({ center: opts.center, zoom: z }); m.panBy([-off[0], -off[1]], { animate: false }); }
    else m.easeTo(Object.assign(opts, { duration: o.duration || 700, essential: true }));
  }
  function glCreate(frame, gen) {
    GL.state = 'loading';
    var slot = frame.querySelector('.m-gl-slot');
    loadLib().then(function (ml) {
      return fontsReady().then(function () { return ml; });
    }).then(function (ml) {
      var el = document.createElement('div');
      el.className = 'm-gl is-loading';
      var cur = S.frame && S.frame.querySelector('.m-gl-slot') || slot;
      cur.appendChild(el);
      GL.el = el;
      SM.mapStyle.prepare(ml);
      var o = { container: el, style: SM.mapStyle.build(styleOpts()), localIdeographFontFamily: SM.mapStyle.fontFamily, maxBounds: meta().maxBounds,
        bounds: targetBounds(), fitBoundsOptions: { padding: pads(), maxZoom: S.code ? 10.5 : 8 } };
      var mo = SM.mapStyle.mapOptions || {}; for (var k in mo) o[k] = mo[k];
      o.minZoom = 2.6;
      var map = new ml.Map(o);
      GL.map = map; GL.key = styleKey();
      SM.mapStyle.attach(map, { busy: function () { return false; } });
      map.on('error', function () { GL.err++; });
      map.on('load', function () {
        GL.state = 'ready'; GL.code = S.code;
        SM.mapStyle.select(map, S.code);
        glMinZoom();
        el.classList.remove('is-loading');
        if (!reduced()) anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 240 });
        var f = S.frame;
        if (f) {
          var ph = f.querySelector('.m-svgwrap'); if (ph) ph.parentNode.removeChild(ph);
          var ld = f.querySelector('.m-load'); if (ld) ld.parentNode.removeChild(ld);
          var lb = f.querySelector('.m-labels'); if (lb) lb.textContent = '';
        }
        glBindPins();
        if (S.focus) { var r = byKey(S.focus); if (r) peekShow([r], {}); glFocusCamera(S.focus, { instant: true }); }
        pinsLayout(true);
        paintScale();
      });
      map.on('move', function () { pinsSchedule(); paintScale(); });
      map.on('click', function (e) {
        if (map.getZoom() > 8.2) return;
        var c = SM.mapStyle.provinceAt(e.lngLat.lng, e.lngLat.lat);
        if (c && c !== S.code) setArea(c, { fromMap: true });
      });
      var hovT = 0;
      map.on('mousemove', function (e) {
        var tt = now(); if (tt - hovT < 60) return; hovT = tt;
        var c = map.getZoom() <= 8.2 ? SM.mapStyle.provinceAt(e.lngLat.lng, e.lngLat.lat) : null;
        SM.mapStyle.hover(map, c && c !== S.code ? c : null);
        map.getCanvas().style.cursor = c && c !== S.code ? 'pointer' : '';
      });
      map.on('mouseout', function () { SM.mapStyle.hover(map, null); });
      if (window.ResizeObserver) {
        GL.ro = new ResizeObserver(function () { try { map.resize(); glMinZoom(); pinsSchedule(); } catch (e) { } });
        GL.ro.observe(el);
      }
    }).catch(function (e) {
      GL.state = 'failed';
      if (gen === S.gen && S.root && S.root.isConnected) toSvg();
    });
  }
  function glBindPins() {
    P.el = S.frame && S.frame.querySelector('.m-pins');
    P.sig = ''; if (P.el) P.el.textContent = '';
    P.project = function (lng, lat) {
      var m = GL.map; if (!m) return null;
      var p = m.project([lng, lat]), c = m.getContainer();
      if (p.x < -40 || p.y < -40 || p.x > c.clientWidth + 40 || p.y > c.clientHeight + 40) return null;
      return [p.x, p.y];
    };
    P.maxed = function () { return GL.map && GL.map.getZoom() >= GL.map.getMaxZoom() - 0.1; };
  }
  function glAttach(frame) {
    var slot = frame.querySelector('.m-gl-slot');
    if (GL.el && slot && GL.el.parentNode !== slot) slot.appendChild(GL.el);
    var m = GL.map;
    try { m.resize(); } catch (e) { }
    if (GL.key !== styleKey()) {
      GL.key = styleKey();
      try {
        m.setStyle(SM.mapStyle.build(styleOpts()), { diff: false });
        m.once('styledata', function () { SM.mapStyle.select(m, S.code); });
      } catch (e) { }
    } else SM.mapStyle.select(m, S.code);
    glBindPins();
    glMinZoom();
    if (S.focus) { var r = byKey(S.focus); if (r) peekShow([r], {}); glFocusCamera(S.focus, { instant: true }); }
    else if (GL.code !== S.code) glCamera({ instant: true });
    GL.code = S.code;
    try { m.getCanvas().style.visibility = ''; m.triggerRepaint(); } catch (e) { }
    pinsLayout(true);
    paintScale();
  }
  function paintScale() {
    var f = S.frame; if (!f) return;
    var bar = f.querySelector('.m-scale-bar'), tx2 = f.querySelector('.m-scale-t');
    if (!bar || !tx2) return;
    var mPerPx;
    if (S.engine === 'gl' && GL.map) {
      var m = GL.map, lat = m.getCenter().lat;
      mPerPx = 40075016.7 * Math.cos(lat * Math.PI / 180) / (512 * Math.pow(2, m.getZoom()));
    } else if (V.vb && V.box) {
      var s = svgScale(); mPerPx = s ? 1112 / s : 0;   // 1 unit = 0.01° ≈ 1.112 km (latitude)
    }
    if (!mPerPx) return;
    var target = mPerPx * 64, steps = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000, 200000, 500000], d = steps[0];
    for (var i = 0; i < steps.length; i++) if (steps[i] <= target) d = steps[i];
    bar.style.width = Math.round(d / mPerPx) + 'px';
    tx2.textContent = d >= 1000 ? (d / 1000) + ' km' : d + ' m';
  }

  /* ================================================================== simple map (SVG) */
  var V = { vb: null, box: null, svg: null, drag: null };
  function svgHtml(ph) {
    var g = geo(); if (!g) return '';
    var paths = Object.keys(g.paths).map(function (c) {
      return '<path class="m-prov' + (c === S.code ? ' is-sel' : '') + '" data-code="' + c + '" d="' + g.paths[c] + '"/>';
    }).join('');
    var sel = S.code && g.paths[S.code] ? '<path class="m-sel" d="' + g.paths[S.code] + '"/>' : '';
    return '<div class="m-svgwrap' + (ph ? ' is-ph' : '') + '"><svg class="m-svg" viewBox="' + esc(svgTarget().join(' ')) + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' +
      '<path class="m-other" d="' + g.others + '"/><g class="m-provs">' + paths + '</g>' + sel + '<g class="m-isls"></g></svg></div>';
  }
  function svgBoxFor(code) {
    var g = geo(); if (!g) return [0, 0, 100, 100];
    var b = code ? g.boxes[code] : g.vb;
    if (!b) return g.vb;
    var pad = code ? Math.max(b[2], b[3]) * 0.18 + 12 : b[2] * 0.05;   // whole country: a margin for the west-coast labels
    return [b[0] - pad, b[1] - pad, b[2] + pad * 2, b[3] + pad * 2];
  }
  function svgTarget() {
    if (S.focus) {
      var r = byKey(S.focus), g = geo();
      if (r && r.hasLL && g) { var xy = g.project(r.loc.lat, r.loc.lng); return [xy[0] - 60, xy[1] - 60, 120, 120]; }
    }
    return svgBoxFor(S.code);
  }
  function svgScale() {
    var el = V.box, v = V.vb; if (!el || !v) return 0;
    return Math.min((el.clientWidth || 1) / v[2], (el.clientHeight || 1) / v[3]);
  }
  function svgToPx(x, y) {
    var el = V.box, v = V.vb, s = svgScale();
    var ox = ((el.clientWidth || 1) - v[2] * s) / 2, oy = ((el.clientHeight || 1) - v[3] * s) / 2;
    return [ox + (x - v[0]) * s, oy + (y - v[1]) * s];
  }
  function svgApply(v) {
    V.vb = v;
    if (V.svg) V.svg.setAttribute('viewBox', v.map(function (n) { return Math.round(n * 10) / 10; }).join(' '));
    svgLabels(); pinsLayout(false); paintScale();
  }
  function svgAnimateTo(v, ms) {
    var a = V.vb.slice();
    if (reduced() || !a) { svgApply(v); return; }
    var t0 = now(), d = ms || 520;
    (function step() {
      var k = clamp((now() - t0) / d, 0, 1), e = 1 - Math.pow(1 - k, 3);
      svgApply(a.map(function (x, i) { return x + (v[i] - x) * e; }));
      if (k < 1) raf(step);
    })();
  }
  function svgLabels() {
    var f = S.frame, g = geo(); if (!f || !g || !V.vb) return;
    var el = f.querySelector('.m-labels'); if (!el) return;
    var zoomed = V.vb[2] < g.vb[2] * 0.42, html = '', big = g.big || [];
    function lab(x, y, text, cls) {
      var p = svgToPx(x, y);
      return '<span class="m-label' + (cls ? ' ' + cls : '') + '" style="transform:translate(' + Math.round(p[0]) + 'px,' + Math.round(p[1]) + 'px)"><span>' + esc(text) + '</span></span>';
    }
    Object.keys(g.labels).forEach(function (c) {
      if (!(zoomed || c === S.code || big.indexOf(c) !== -1)) return;
      html += lab(g.labels[c][0], g.labels[c][1], provName(c), c === S.code ? 'is-sel' : '');
    });
    (g.seas || []).forEach(function (s) { html += lab(s[0], s[1], t('map.sea.' + s[2]), 'is-sea'); });
    el.innerHTML = html;
  }
  function svgMount() {
    var f = S.frame, g = geo(); if (!f || !g) return;
    var wrap = f.querySelector('.m-svgwrap');
    if (!wrap) { f.insertAdjacentHTML('afterbegin', svgHtml(false)); wrap = f.querySelector('.m-svgwrap'); }
    wrap.classList.remove('is-ph');
    V.box = wrap; V.svg = wrap.querySelector('svg');
    V.vb = svgTarget();
    P.el = f.querySelector('.m-pins'); P.sig = ''; if (P.el) P.el.textContent = '';
    P.project = function (lng, lat) {
      var xy = g.project(lat, lng), p = svgToPx(xy[0], xy[1]);
      if (p[0] < -30 || p[1] < -30 || p[0] > V.box.clientWidth + 30 || p[1] > V.box.clientHeight + 30) return null;
      return p;
    };
    P.maxed = function () { return V.vb[2] <= 40; };
    svgApply(V.vb);
    pinsLayout(true);
    if (S.focus) { var r = byKey(S.focus); if (r) peekShow([r], {}); }
    // tap a state; drag to pan; wheel to zoom
    var svg = V.svg;
    svg.addEventListener('click', function (e) {
      if (V.moved) return;
      var p = e.target.closest && e.target.closest('.m-prov');
      if (p && p.getAttribute('data-code') !== S.code) setArea(p.getAttribute('data-code'), { fromMap: true });
    });
    svg.addEventListener('pointerdown', function (e) {
      V.drag = { x: e.clientX, y: e.clientY, vb: V.vb.slice() }; V.moved = false;
    });
    var onMove = function (e) {
      if (!V.drag) return;
      var s = svgScale(), dx = (e.clientX - V.drag.x) / s, dy = (e.clientY - V.drag.y) / s;
      if (Math.abs(e.clientX - V.drag.x) + Math.abs(e.clientY - V.drag.y) > 6) V.moved = true;
      if (V.moved) svgApply([V.drag.vb[0] - dx, V.drag.vb[1] - dy, V.drag.vb[2], V.drag.vb[3]]);
    };
    var onUp = function () { V.drag = null; setTimeout(function () { V.moved = false; }, 0); };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    svg.addEventListener('wheel', function (e) { e.preventDefault(); svgZoom(e.deltaY < 0 ? 1 : -1); }, { passive: false });
    if (window.ResizeObserver) { var ro = new ResizeObserver(function () { svgApply(V.vb); }); ro.observe(wrap); }
    var off0 = S.off;
    S.off = function () { if (off0) off0(); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); if (ro) ro.disconnect(); };
  }
  function svgZoom(dir) {
    if (!V.vb) return;
    var f = dir > 0 ? 1 / 1.6 : 1.6, v = V.vb, g = geo();
    var w = clamp(v[2] * f, 30, g.vb[2] * 1.1), h = v[3] * (w / v[2]), cx = v[0] + v[2] / 2, cy = v[1] + v[3] / 2;
    svgAnimateTo([cx - w / 2, cy - h / 2, w, h], 300);
  }
  function toSvg() {
    S.engine = 'svg';
    var f = S.frame; if (!f) return;
    var wrap = f.closest('.m-mapwrap'); if (wrap) wrap.classList.add('is-svg');
    var ld = f.querySelector('.m-load'); if (ld) ld.parentNode.removeChild(ld);
    var at = f.querySelector('.m-attr');
    if (at) at.innerHTML = String(t('map.attrSimple')).split('|').map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('');
    if (!f.querySelector('.m-simple')) f.insertAdjacentHTML('beforeend', '<div class="m-simple">' + esc(t('map.simple')) + '</div>');
    svgMount();
  }

  /* ================================================================== peek card */
  function peekEl() { return S.root && S.root.querySelector('#m-peek'); }
  function peekOpen() { var el = peekEl(); return !!(el && !el.hidden); }
  function peekHtml(m) {
    if (m.length > 1) {
      return '<div class="m-peek-card" role="dialog" aria-label="' + esc(t('map.clusterHere', { n: m.length })) + '">' +
        '<div class="m-peek-row"><p class="m-peek-name">' + esc(t('map.clusterHere', { n: m.length })) + '</p>' +
        '<button type="button" class="m-peek-x" data-act="map-peek-close" aria-label="' + esc(t('map.close')) + '">' + icon('close') + '</button></div>' +
        '<ul class="m-peek-list">' + m.map(function (r) {
          return '<li><button type="button" class="m-peek-item" data-act="map-peek-pick" data-key="' + esc(r.key) + '">' + (ui().catIcon ? ui().catIcon(r.cat, 'xs') : '') +
            '<span class="m-peek-iname">' + esc(locTitle(r).text) + '</span>' + arrow('r') + '</button></li>';
        }).join('') + '</ul></div>';
    }
    var r = m[0], loc = r.loc, nm = locTitle(r), phone = loc.phone || (r.p.contact && r.p.contact.phone) || null;
    var metaBits = [catLabel(r.cat)]; if (r.pref) metaBits.push(provName(r.pref));
    return '<div class="m-peek-card" role="dialog" aria-label="' + esc(t('map.peekLabel')) + '">' +
      '<div class="m-peek-row">' + (ui().catIcon ? ui().catIcon(r.cat, 'sm') : '') +
        '<div class="m-peek-text"><p class="m-peek-meta">' + metaBits.map(esc).join('<i aria-hidden="true"></i>') + '</p>' +
          '<p class="m-peek-name">' + esc(nm.text) + '</p>' + (nm.sub ? '<p class="m-peek-sub">' + esc(nm.sub) + '</p>' : '') +
          (loc.hours ? '<p class="m-peek-hours">' + esc(L(loc.hours)) + '</p>' : '') + '</div>' +
        '<button type="button" class="m-peek-x" data-act="map-peek-close" aria-label="' + esc(t('map.close')) + '">' + icon('close') + '</button></div>' +
      (phone ? '<div class="m-peek-tel">' + telHtml(phone, null) + '</div>' : '') +
      '<div class="m-peek-acts">' +
        '<a class="m-peek-link" href="#/p/' + esc(encodeURIComponent(r.p.id)) + '"><span>' + esc(t('map.progPage')) + '</span>' + arrow('r') + '</a>' +
        '<a class="m-peek-link" href="' + esc(gmaps(loc)) + '" target="_blank" rel="noopener"><span>' + esc(t('map.gmaps')) + '</span>' + icon('external') + '</a>' +
        '<button type="button" class="m-peek-link" data-act="map-tolist" data-key="' + esc(r.key) + '"><span>' + esc(t('map.toList')) + '</span>' + icon('list') + '</button>' +
      '</div></div>';
  }
  function peekShow(m, o) {
    var el = peekEl(); if (!el) return;
    o = o || {};
    var was = !el.hidden;
    el.innerHTML = peekHtml(m);
    el.hidden = false;
    if (!was && !reduced()) anim(el.firstElementChild, [{ transform: 'translateY(24px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(0.2, 0, 0, 1)' });
    if (o.keyboard) { var x = el.querySelector('.m-peek-x'); if (x) try { x.focus({ preventScroll: true }); } catch (e) { } }
  }
  function peekClose() {
    var el = peekEl(); if (!el || el.hidden) return;
    el.hidden = true; el.innerHTML = '';
    if (S.focus) { S.focus = null; markRows(); pinsLayout(false); setHash(); }
  }

  /* ================================================================== actions */
  function markRows() {
    if (!S.root) return;
    Array.prototype.forEach.call(S.root.querySelectorAll('.m-loc.is-focus'), function (x) { x.classList.remove('is-focus'); });
    if (S.focus) { var row = S.root.querySelector('.m-loc[data-key="' + cssEsc(S.focus) + '"]'); if (row) row.classList.add('is-focus'); }
  }
  function setPane(p, o) {
    S.pane = p === 'list' ? 'list' : 'map';
    store('mapPane', S.pane);
    var lay = S.root && S.root.querySelector('.m-layout'); if (lay) lay.setAttribute('data-pane', S.pane);
    Array.prototype.forEach.call(S.root ? S.root.querySelectorAll('.m-pane [data-value]') : [], function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-value') === S.pane)); });
    if (S.pane === 'map') {
      raf(function () {
        if (S.engine === 'gl' && GL.map) { try { GL.map.resize(); glMinZoom(); } catch (e) { } pinsLayout(false); }
        else if (V.vb) svgApply(V.vb);
      });
    }
  }
  function refresh(o) {
    o = o || {};
    if (!S.root) return;
    var ctl = S.root.querySelector('#m-controls'); if (ctl) ctl.innerHTML = controlsHtml();
    var list = S.root.querySelector('#m-list');
    if (list) {
      list.innerHTML = listHtml();
      if (!reduced()) { list.classList.remove('is-swap'); void list.offsetWidth; list.classList.add('is-swap'); }
    }
    var st = S.root.querySelector('#m-status');
    if (st) { var n = S.root.querySelectorAll('#m-list .m-loc').length; st.textContent = (S.code ? provName(S.code) : t('map.all')) + ': ' + n + ' ' + t('map.unit'); }
    var wrap = S.root.querySelector('.m-mapwrap'); if (wrap) wrap.setAttribute('aria-label', t('map.mapLabel', { name: S.code ? provName(S.code) : t('map.all') }));
    var zs = S.root.querySelector('.m-zoom'), za = zs && zs.querySelector('.m-zarea');
    if (zs && S.code && !za) zs.insertAdjacentHTML('beforeend', '<button type="button" class="m-zbtn m-zarea" data-act="map-fit-area">' + icon('pin') + '</button>');
    if (za && !S.code) za.parentNode.removeChild(za);
    za = zs && zs.querySelector('.m-zarea');
    if (za) { za.setAttribute('aria-label', t('map.fitArea', { name: provName(S.code) })); za.title = t('map.fitArea', { name: provName(S.code) }); }
    if (S.engine === 'gl' && GL.map) { SM.mapStyle.select(GL.map, S.code); if (o.camera) glCamera(); }
    if (S.engine === 'svg' && V.svg) {
      Array.prototype.forEach.call(V.svg.querySelectorAll('.m-prov'), function (p) { p.classList.toggle('is-sel', p.getAttribute('data-code') === S.code); });
      var sp = V.svg.querySelector('.m-sel'), g = geo();
      if (sp) sp.parentNode.removeChild(sp);
      if (S.code && g.paths[S.code]) V.svg.querySelector('.m-isls').insertAdjacentHTML('beforebegin', '<path class="m-sel" d="' + g.paths[S.code] + '"/>');
      if (o.camera) svgAnimateTo(svgBoxFor(S.code)); else svgLabels();
    }
    P.sig = '';
    pinsLayout(!!o.drop);
  }
  function setArea(code, o) {
    o = o || {};
    code = code === 'all' || !isCode(code) ? null : code;
    S.code = code; S.showAll = false;
    var pe = peekEl(); if (pe && !pe.hidden) { pe.hidden = true; pe.innerHTML = ''; }
    S.focus = null;
    GL.code = code;
    setHash();
    refresh({ camera: true, drop: true });
  }
  function focusLoc(key, o) {
    o = o || {};
    var r = byKey(key); if (!r) return;
    S.focus = key;
    markRows();
    setHash();
    if (o.map && r.hasLL) {
      setPane('map');
      if (S.engine === 'gl' && GL.map) { peekShow([r], o); glFocusCamera(key, {}); }
      else if (S.engine === 'svg' && V.vb) { peekShow([r], o); svgAnimateTo(svgTarget()); }
      else peekShow([r], o);
      if (!wide()) { var w = S.root.querySelector('.m-mapwrap'); if (w) { try { w.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'nearest' }); } catch (e) { } } }
      pinsLayout(false);
    }
    if (o.list) {
      setPane('list');
      var row = S.root && S.root.querySelector('.m-loc[data-key="' + cssEsc(key) + '"]');
      if (!row && S.code && r.pref !== S.code) { S.showAll = true; refresh(); row = S.root.querySelector('.m-loc[data-key="' + cssEsc(key) + '"]'); }
      if (row) {
        var d = row.querySelector('.m-more'); if (d) d.open = true;
        try { row.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' }); } catch (e) { }
        if (!reduced()) anim(row, [{ backgroundColor: 'var(--action-tint, #E3F0E8)' }, { backgroundColor: 'transparent' }], { duration: 900 });
        row.setAttribute('tabindex', '-1'); try { row.focus({ preventScroll: true }); } catch (e) { }
      }
    }
  }

  /* picker: "Seluruh Malaysia" + your state, then the 16 by region; the search also finds short and other names (KL, Penang, Malacca) */
  function pickerHtml() {
    var mine = mineCode();
    function opt(code, title, sub, on) {
      return '<button type="button" class="m-pk-opt" data-act="map-area" data-code="' + esc(code) + '" aria-pressed="' + on + '">' +
        '<span class="m-pk-text"><b>' + esc(title) + '</b><small>' + esc(sub) + '</small></span>' +
        (on ? '<span class="m-pk-on">' + esc(t('map.selected')) + '</span>' : arrow('r')) + '</button>';
    }
    var top = '<div class="m-pk-top">' + opt('all', t('map.all'), t('map.allSub'), !S.code) +
      (mine ? opt(mine, provName(mine), t('map.yours'), S.code === mine) : '') + '</div>';
    var body = regions().map(function (rg) {
      var cells = prefList().filter(function (p) { return p.region === rg.key; }).map(function (p) {
        var q = [p.name, p.short, p.en].concat(p.merged || []).map(fold).join(' ');
        var mq = (p.merged || []).map(function (m) { return fold(m) + '=' + m; }).join('|');
        return '<button type="button" class="m-pk-cell" data-act="map-area" data-code="' + p.code + '" aria-pressed="' + (p.code === S.code) + '" data-q="' + esc(q) + '" data-m="' + esc(mq) + '">' +
          '<span class="m-pk-n">' + esc(provName(p.code)) + '</span>' +
          '<small class="m-pk-s">' + esc(p.code === mine ? t('map.yoursShort') : (p.type === 'ft' ? t('map.ft') : t('map.state'))) + '</small>' +
          '<small class="m-pk-was" hidden></small></button>';
      }).join('');
      return '<section class="m-pk-group" data-region="' + rg.key + '"><h3 class="m-pk-gtitle">' + esc(regionName(rg)) + '</h3><div class="m-pk-grid">' + cells + '</div></section>';
    }).join('');
    var field = ui().searchField ? ui().searchField({ id: 'm-pk-q', placeholder: t('map.search'), label: t('map.searchLabel') }) :
      '<label class="search"><span class="sr-only">' + esc(t('map.searchLabel')) + '</span><input class="input" id="m-pk-q" type="search" placeholder="' + esc(t('map.search')) + '"></label>';
    return '<div class="v-map m-pk">' + field + top + '<div class="m-pk-body">' + body +
      '<p class="m-pk-none" hidden>' + esc(t('map.noHit')) + '</p><p class="m-pk-note">' + esc(t('map.mergedNote')) + '</p></div></div>';
  }
  function openPicker() {
    if (!SM.sheet) return;
    SM.sheet(pickerHtml(), {
      title: t('map.pick'), cls: 'm-pk-sheet',
      mount: function (dlg) {
        var q = dlg.querySelector('#m-pk-q'), pk = dlg.querySelector('.m-pk');
        if (!q || !pk) return;
        q.addEventListener('input', function () {
          var v = fold(q.value).replace(/^(negeri|wilayahpersekutuan)(?=.)/, ''), any = false;
          pk.classList.toggle('is-search', !!v);
          Array.prototype.forEach.call(pk.querySelectorAll('.m-pk-cell'), function (b) {
            var ok = !v || b.getAttribute('data-q').replace(/ /g, '|').split('|').some(function (w) { return w.indexOf(v) !== -1; });
            b.hidden = !ok; if (ok && v) any = true;
            var was = b.querySelector('.m-pk-was'), hit = null;
            if (v) (b.getAttribute('data-m') || '').split('|').forEach(function (x) { var kv = x.split('='); if (kv[0] && kv[0].indexOf(v) !== -1 && !hit) hit = kv[1]; });
            if (was) { was.hidden = !hit; was.textContent = hit ? t('map.wasNamed', { old: hit }) : ''; }
          });
          Array.prototype.forEach.call(pk.querySelectorAll('.m-pk-group'), function (s) { s.hidden = !s.querySelector('.m-pk-cell:not([hidden])'); });
          var top = pk.querySelector('.m-pk-top'); if (top) top.hidden = !!v;
          var none = pk.querySelector('.m-pk-none'); if (none) none.hidden = !v || any;
        });
      }
    });
  }

  if (SM.on) {
    SM.on('map-pick', function () { openPicker(); });
    SM.on('map-area', function (el) {
      var code = el.getAttribute('data-code');
      var fromSheet = !!(el.closest && el.closest('.m-pk'));
      var root0 = S.root;
      var go = function () {
        if (!S.root || S.root !== root0 || !S.root.isConnected) return;
        setArea(code, {});
        var pk = S.root.querySelector('.m-picker');
        if (fromSheet && pk) { try { pk.focus({ preventScroll: true }); } catch (e) { } }
      };
      if (fromSheet && SM.closeSheet) { SM.closeSheet({ noFocus: true }); if (!reduced()) { setTimeout(go, 180); return; } }
      go();
    });
    SM.on('map-cat', function (el) {
      var c = el.getAttribute('data-cat') || null;
      S.cat = S.cat === c ? null : c;
      store('mapCat', S.cat);
      if (S.focus) { var fr = byKey(S.focus); if (!fr || !catMatch(fr)) peekClose(); }
      refresh({ drop: true });
      var b = S.root && S.root.querySelector('.m-cats [data-cat="' + (S.cat || '') + '"]'); if (b) { try { b.focus({ preventScroll: true }); } catch (e) { } }
    });
    SM.on('map-aud', function (el) {
      var v = el.getAttribute('data-value'); if (v !== 'jr' && v !== 'hs' && v !== 'all') return;
      S.aud = v; store('mapAud', v);
      if (S.focus) { var fr = byKey(S.focus); if (!fr || !catMatch(fr)) peekClose(); }
      refresh({ drop: true });
      var b = S.root && S.root.querySelector('.m-aud [data-value="' + v + '"]'); if (b) { try { b.focus({ preventScroll: true }); } catch (e) { } }
    });
    SM.on('map-pane', function (el) { setPane(el.getAttribute('data-value')); });
    SM.on('map-zoom', function (el) {
      var dir = el.getAttribute('data-dir') === 'in' ? 1 : -1;
      if (S.engine === 'gl' && GL.map) {
        var m = GL.map, z = clamp(m.getZoom() + dir, m.getMinZoom(), m.getMaxZoom());
        if (reduced()) m.jumpTo({ zoom: z }); else m.easeTo({ zoom: z, duration: 300 });
        return;
      }
      svgZoom(dir);
    });
    SM.on('map-fit', function () {
      peekClose();
      if (S.engine === 'gl' && GL.map) { try { GL.map.fitBounds(allBounds(), { padding: pads(), maxZoom: 8, duration: reduced() ? 0 : 800 }); } catch (e) { } return; }
      if (V.vb) svgAnimateTo(svgBoxFor(null));
    });
    SM.on('map-fit-area', function () {
      peekClose();
      if (S.engine === 'gl' && GL.map) { glCamera(); return; }
      if (V.vb) svgAnimateTo(svgBoxFor(S.code));
    });
    SM.on('map-more', function () { S.showAll = true; refresh(); });
    SM.on('map-peek-close', function () { peekClose(); });
    SM.on('map-peek-pick', function (el) { focusLoc(el.getAttribute('data-key'), { map: true }); });
    SM.on('map-tolist', function (el) { var k = el.getAttribute('data-key'); var pe = peekEl(); if (pe) { pe.hidden = true; pe.innerHTML = ''; } focusLoc(k, { list: true }); });
    SM.on('map-show', function (el, ev) { focusLoc(el.getAttribute('data-key'), { map: true, keyboard: !!(ev && ev.detail === 0) }); });
    SM.on('map-pin', function (el, ev) {
      var key = el.getAttribute('data-key'), c = clusterOf(key); if (!c) return;
      var kb = !!(ev && ev.detail === 0);
      if (c.m.length > 1) {
        var lats = c.m.map(function (r) { return r.loc.lat; }), lngs = c.m.map(function (r) { return r.loc.lng; });
        var spread = Math.max(Math.max.apply(null, lats) - Math.min.apply(null, lats), Math.max.apply(null, lngs) - Math.min.apply(null, lngs));
        if (spread < 0.0004 || P.maxed()) { peekShow(c.m, { keyboard: kb }); return; }
        if (S.engine === 'gl' && GL.map) {
          var b = [Math.min.apply(null, lngs), Math.min.apply(null, lats), Math.max.apply(null, lngs), Math.max.apply(null, lats)];
          try { GL.map.fitBounds(b, { padding: pads(), maxZoom: Math.min(GL.map.getMaxZoom(), GL.map.getZoom() + 4), duration: reduced() ? 0 : 600 }); } catch (e) { }
        } else if (V.vb) {
          var g = geo(), xs = c.m.map(function (r) { return g.project(r.loc.lat, r.loc.lng); });
          var x0 = Math.min.apply(null, xs.map(function (p) { return p[0]; })), x1 = Math.max.apply(null, xs.map(function (p) { return p[0]; }));
          var y0 = Math.min.apply(null, xs.map(function (p) { return p[1]; })), y1 = Math.max.apply(null, xs.map(function (p) { return p[1]; }));
          var sz = Math.max(x1 - x0, y1 - y0, 30) * 1.6;
          svgAnimateTo([(x0 + x1) / 2 - sz / 2, (y0 + y1) / 2 - sz / 2, sz, sz]);
        }
        return;
      }
      S.focus = c.m[0].key;
      markRows(); setHash();
      peekShow(c.m, { keyboard: kb });
      pinsLayout(false);
      if (S.engine === 'gl' && GL.map) glFocusCamera(S.focus, { zoom: GL.map.getZoom() });
    });
    SM.on('map-skip', function (el, ev) {
      if (ev) ev.preventDefault();
      setPane('list');
      var l = S.root && S.root.querySelector('#m-list'); if (l) { try { l.focus(); } catch (e) { } }
    });
  }

  /* ================================================================== mount */
  function mount(root) {
    if (S.off) { try { S.off(); } catch (e) { } S.off = null; }
    var gen = ++S.gen;
    S.root = root;
    S.frame = root.querySelector('#m-map');
    P.el = null; P.sig = ''; V.vb = null; V.svg = null; V.box = null;
    if (S.bad) {
      var bad = S.bad; S.bad = null;
      after(function () { if (gen !== S.gen) return; setHash(); if (SM.toast) { try { SM.toast(t(bad === 'area' ? 'map.badArea' : 'map.badPlace')); } catch (e) { } } });
    }
    var onEsc = function (e) {
      if ((e.key !== 'Escape' && e.key !== 'Esc') || e.defaultPrevented || !peekOpen()) return;
      if (SM.sheetOpen && SM.sheetOpen()) return;
      peekClose();
    };
    document.addEventListener('keydown', onEsc);
    var onWide = function () { if (S.engine === 'gl' && GL.map) { try { GL.map.resize(); } catch (e) { } } pinsSchedule(); };
    if (wideMq && wideMq.addEventListener) wideMq.addEventListener('change', onWide);
    S.off = function () { document.removeEventListener('keydown', onEsc); if (wideMq && wideMq.removeEventListener) wideMq.removeEventListener('change', onWide); };
    if (!S.frame) return;
    if (S.engine === 'gl' && GL.state === 'ready' && GL.map) { glAttach(S.frame); return; }
    after(function () {
      if (gen !== S.gen || !root.isConnected) return;
      if (S.engine === 'svg') { svgMount(); return; }
      // the placeholder (states only) holds the frame until MapLibre is in
      var ph = S.frame.querySelector('.m-svgwrap.is-ph');
      if (ph) { V.box = ph; V.svg = ph.querySelector('svg'); V.vb = svgTarget(); }
      if (GL.state === 'failed') { toSvg(); return; }
      if (GL.state === 'idle') glCreate(S.frame, gen);
      else if (GL.state === 'loading') {
        var wait = setInterval(function () {
          if (gen !== S.gen) { clearInterval(wait); return; }
          if (GL.state === 'ready') { clearInterval(wait); var f = S.frame; ['.m-svgwrap', '.m-load'].forEach(function (s) { var x = f.querySelector(s); if (x) x.parentNode.removeChild(x); }); glAttach(f); }
          else if (GL.state === 'failed') { clearInterval(wait); toSvg(); }
        }, 120);
      }
    });
  }

  SM.views.map = { tab: 'map', title: { en: 'Map', ms: 'Peta' }, render: render, mount: mount };
  /* for tests and the integrator */
  SM.mapView = {
    map: function () { return GL.map; },
    engine: function () { return S.engine; },
    state: function () { return GL.state; },
    pins: function () { return P.el ? P.el.children.length : 0; },
    errors: function () { return GL.err; },
    lazy: function () { return SM.mapStyle && SM.mapStyle.lazyState ? SM.mapStyle.lazyState() : null; }
  };
})();
