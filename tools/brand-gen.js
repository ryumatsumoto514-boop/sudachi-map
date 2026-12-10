/* Peta Keluar Sarang / Leaving the Nest Map — brand geometry generator (UI-A, Malaysia edition; from the Vietnam one).
   Builds, from Be Vietnam Pro Bold outlines, every path the app draws as a picture rather than as text:
     - the nest box (20-unit station box, ink, with a drawn nest knocked out: three twig strokes + an egg)
     - the wordmarks: ms "Keluar Sarang" (five groups: Ke·lu·ar·Sa·rang) and en "Leaving the Nest" (one group per word)
     - the line under each lockup (run, 45° step, run) and the step position S
     - the six category station signs of the opening (ms and en words), laid out on one row
   Usage:  node tools/brand-gen.js [fontDir] > /tmp/brand.json
   fontDir holds the @fontsource/be-vietnam-pro *.woff files (opentype.js reads woff, not woff2):
     npm pack @fontsource/be-vietnam-pro && tar xzf … → package/files/
   Needs opentype.js (npm i opentype.js@1 in any folder; set NODE_PATH to it). Paste the output with care:
   js/icons.js (BR), index.html (#launch + favicon), assets/brand/*.svg. tools/brand-launch.js writes the #launch
   markup and the static app-bar lockup from this output. */
'use strict';
const ot = require('opentype.js');
const dir = process.argv[2] || '/tmp/fdl/fontsource-be-vietnam-pro-5.3.1/package/files/';
const fonts = ['latin', 'latin-ext', 'vietnamese'].map(s => ot.loadSync(dir + 'be-vietnam-pro-' + s + '-700-normal.woff'));
const r = n => +n.toFixed(3);
function fontFor(ch) { return fonts.find(f => f.charToGlyphIndex(ch) > 0) || fonts[0]; }

/* lay out a string: groups = array of strings (each becomes one path); returns {groups:[{d,x0,x1}], x0, x1} */
function layout(groups, F, baseline, x0ink, track) {
  // pen start so that the first glyph's ink starts at x0ink
  const first = groups[0][0], f0 = fontFor(first), g0 = f0.charToGlyph(first);
  let pen = x0ink - g0.getBoundingBox().x1 * F / 1000;
  const out = [];
  let prev = null;
  groups.forEach((str, gi) => {
    let d = '', ix0 = Infinity, ix1 = -Infinity;
    for (const ch of str) {
      const f = fontFor(ch), g = f.charToGlyph(ch);
      if (prev && prev.f === f) pen += f.getKerningValue(prev.g, g) * F / 1000;
      if (ch !== ' ') {
        const p = g.getPath(pen, baseline, F);
        d += p.toPathData(3);
        const bb = p.getBoundingBox();
        ix0 = Math.min(ix0, bb.x1); ix1 = Math.max(ix1, bb.x2);
      }
      pen += g.advanceWidth * F / 1000 + track * F;
      prev = { f, g };
    }
    out.push({ d, x0: r(ix0), x1: r(ix1) });
  });
  return { groups: out, x0: out[0].x0, x1: out[out.length - 1].x1 };
}

/* a thick quadratic curve as a closed polygon (square ends) */
function band(p0, c, p1, w) {
  const N = 16, L = [], R = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, mt = 1 - t;
    const x = mt * mt * p0[0] + 2 * mt * t * c[0] + t * t * p1[0];
    const y = mt * mt * p0[1] + 2 * mt * t * c[1] + t * t * p1[1];
    let dx = 2 * mt * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]);
    let dy = 2 * mt * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]);
    const len = Math.hypot(dx, dy); dx /= len; dy /= len;
    L.push([x - dy * w / 2, y + dx * w / 2]); R.push([x + dy * w / 2, y - dx * w / 2]);
  }
  const pts = R.concat(L.reverse());
  return 'M' + pts.map(p => r(p[0]) + ' ' + r(p[1])).join('L') + 'Z';
}
/* the nest, knocked out of the 20×20 box (fill-rule evenodd: the pieces never overlap): an egg sitting in a
   half-round bowl of two woven bands (slanted gaps cut each band into twigs, leaning opposite ways). */
const CX = 10, TOPY = 11.4, RX = 8, RY = 6.1;
function ex(y) { const k = (y - TOPY) / RY; return k >= 1 ? 0 : RX * Math.sqrt(1 - k * k); }
// one piece of the band y1..y2 between two slanted cuts x = a + k(y - ym) (null = the bowl's own edge)
function piece(y1, y2, a, b, k, g) {
  const ym = (y1 + y2) / 2, N = 12, L = [], R = [];
  for (let i = 0; i <= N; i++) {
    const y = y1 + (y2 - y1) * i / N, e = ex(y);
    let l = CX - e, rr = CX + e;
    if (a !== null) l = Math.max(l, a + k * (y - ym) + g / 2);
    if (b !== null) rr = Math.min(rr, b + k * (y - ym) - g / 2);
    if (rr - l < 0.05) continue;
    L.push([l, y]); R.push([rr, y]);
  }
  const pts = L.concat(R.reverse());
  return 'M' + pts.map(p => r(p[0]) + ' ' + r(p[1])).join('L') + 'Z';
}
const G = 0.75, B1 = [TOPY, 14.2], B2 = [14.2 + G, TOPY + RY - 0.05];
const NEST = [
  'M10 3.9A2.5 3.1 0 1 1 10 10.1A2.5 3.1 0 1 1 10 3.9Z',                 // the egg
  piece(B1[0], B1[1], null, 6.2, -0.55, G), piece(B1[0], B1[1], 6.2, 13.8, -0.55, G), piece(B1[0], B1[1], 13.8, null, -0.55, G),
  piece(B2[0], B2[1], null, 10, 0.55, G), piece(B2[0], B2[1], 10, null, 0.55, G)
];
const BOX = 'M0 0H20V20H0Z' + NEST.join('');

/* wordmarks (ms: size so the word sits like the English one: cap height 10.07 → baseline 17.6) */
const MS_F = +(process.env.MS_F || 13.6), MS_B = 17.6;
const ms = layout(['Ke', 'lu', 'ar', ' Sa', 'rang'], MS_F, MS_B, 23.333, -0.012);
const en = layout(['Leaving', ' the', ' Nest'], 13.6, 17.6, 23.333, -0.012);
function line(S) {
  return { S: r(S), W: r(S + 9.671), top: 21, run1: 'M0 21H' + r(S + 0.1) + 'V23H0Z', run2: 'M' + r(S + 5.242) + ' 17H' + r(S + 9.671) + 'V19H' + r(S + 5.242) + 'Z' };
}
/* the 45° step (v10 geometry) moved so its foot is at x = S */
function shiftStep(S) {
  const dx = S - 124.329, f = x => r(x + dx);
  return 'M' + f(124.329) + ' 23L' + f(124.379) + ' 23A2.5 2.5 0 0 0 ' + f(126.146) + ' 22.268L' + f(129.268) + ' 19.146A0.5 0.5 0 0 1 ' + f(129.621) + ' 19L' +
    f(129.671) + ' 19L' + f(129.671) + ' 17L' + f(129.621) + ' 17A2.5 2.5 0 0 0 ' + f(127.854) + ' 17.732L' + f(124.732) + ' 20.854A0.5 0.5 0 0 1 ' + f(124.379) + ' 21L' + f(124.329) + ' 21Z';
}
function lineFor(word) { const L = line(r(word.x1 + 2.2)); L.step = shiftStep(L.S); return L; }
const msLine = lineFor(ms), enLine = lineFor(en);

/* stations: one row of filled signs on the line (bottom at y 21), the word knocked out in paper.
   x in lockup units from 22 (just right of the box). */
function stations(words, F, H, padX, gap) {
  let x = 22; const out = [];
  words.forEach(wd => {
    const base = 21 - H + 1.05 + 0.95 * F;                  // stacked marks fit above, the dot below fits under
    const L = layout([wd], F, base, x + padX, -0.01);
    const w = r(L.x1 - x + padX);
    out.push({ word: wd, x: r(x), w, h: H, text: L.groups[0].d });
    x = x + w + gap;
  });
  return { list: out, end: r(x - gap) };
}
const stMs = stations(['Rumah', 'Wang', 'Pendidikan', 'Kerja', 'Dokumen', 'Berbual'], +(process.env.ST_F || 4.4), 7.4, 1.1, 1.1);
const stEn = stations(['Home', 'Money', 'Study', 'Work', 'Papers', 'Talk'], 5.2, 8, 1.3, 1.6);

/* the 24-grid mark (favicon / SM.icon('logo')): the box + a 3-unit foot line */
const MARK24 = { box: BOX, foot: 'M0 21H24V24H0Z' };

process.stdout.write(JSON.stringify({ box: BOX, nest: NEST, ms: { ...ms, line: msLine }, en: { ...en, line: enLine }, stMs, stEn, mark24: MARK24 }, null, 1));
