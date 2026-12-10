/* Peta Keluar Sarang — writes the brand geometry from tools/brand-gen.js into the app (UI-A, Malaysia edition).
   Usage:  NODE_PATH=<opentype.js> node tools/brand-gen.js > /tmp/brand.json && node tools/brand-launch.js /tmp/brand.json
   1. js/icons.js: the BR.ms / BR.en wordmarks (groups g, width w, line).
   2. index.html: the opening's lockup frame (#launch .lx-lockup: both languages' lines, letters and stations with
      their timings), --lx-S / --lx-ref per language, and the static app-bar lockup (= SM.brand.lockup({label:false})
      in Malay, byte-identical to what boot paints).
   Timings: a station sinks (--lx-d2) when the train's nose reaches its left edge; a letter group rises (--lx-d1) when
   the nose passes the group's middle (+24ms). The train is 11u long and follows @keyframes lx-train (900ms from 1000ms). */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const B = JSON.parse(fs.readFileSync(process.argv[2] || '/tmp/brand.json', 'utf8'));
const r = n => +(+n).toFixed(3);

/* ---- 1. js/icons.js ---- */
const iconsP = path.join(ROOT, 'js/icons.js');
let ic = fs.readFileSync(iconsP, 'utf8');
function brBlock(key, name, W) {
  const L = W.line;
  return '    ' + key + ": { name: '" + name + "', w: " + r(W.x1) + ', h: 20, g: [\n' +
    W.groups.map(g => "      '" + g.d + "'").join(',\n') + '\n' +
    "    ], line: { S: " + L.S + ', W: ' + L.W + ', top: 21, run1: \'' + L.run1 + "', step: '" + L.step + "', run2: '" + L.run2 + "' } }";
}
const a = ic.indexOf('  var BR = {'), b = ic.indexOf('  };', a);
if (a < 0 || b < 0) throw new Error('BR block not found');
ic = ic.slice(0, a) + '  var BR = {\n    box: BOX,\n' + brBlock('ms', 'Keluar Sarang', B.ms) + ',\n' + brBlock('en', 'Leaving the Nest', B.en) + '\n' + ic.slice(b);
fs.writeFileSync(iconsP, ic);

/* ---- train model (index.html @keyframes lx-train) ---- */
function bez(x1, y1, x2, y2) {
  return function (x) {
    let lo = 0, hi = 1, t = x;
    for (let i = 0; i < 40; i++) { t = (lo + hi) / 2; const cx = 3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3; if (cx < x) lo = t; else hi = t; }
    return 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3;
  };
}
function trainX(ms, S) {   // the train's left edge (u) at ms after first paint
  const p = (ms - 1000) / 900;
  const K = [[0, 0, bez(.33, 0, .67, .33)], [.122, 12.3, x => x], [.511, S - 26.929, bez(.33, .67, .67, 1)], [.644, S - 11.829, null]];
  if (p <= 0) return 0;
  for (let i = 0; i < K.length - 1; i++) {
    if (p <= K[i + 1][0]) { const f = (p - K[i][0]) / (K[i + 1][0] - K[i][0]); return K[i][1] + (K[i + 1][1] - K[i][1]) * K[i][2](f); }
  }
  return S - 11.829;
}
function when(nose, S) { for (let t = 1000; t < 1900; t++) if (trainX(t, S) + 11 >= nose) return t; return 1600; }

/* ---- 2. index.html ---- */
const SVG = (vb, w, h, inner, extra) => '<svg viewBox="' + vb + '" width="' + w + '" height="' + h + '" overflow="visible" aria-hidden="true" focusable="false">' + inner + '</svg>';
function langParts(lg, W, st) {
  const L = W.line, S = L.S;
  const ll = '<div class="lx-ll lx-' + lg + '" style="width:calc(' + L.W + ' * var(--lx-u))">' +
    SVG('0 0 ' + L.W + ' 23', L.W, 23, '<path d="M23.333 21H' + r(S + 0.1) + 'V23H23.333Z"/><path d="' + L.step + '"/><path d="' + L.run2 + '"/>') + '</div>';
  let clip = '<div class="lx-clip lx-' + lg + '">';
  W.groups.forEach(g => {
    const w = r(g.x1 - g.x0), d1 = Math.min(1700, when((g.x0 + g.x1) / 2, S) + 24);
    clip += '<div class="lx-g" style="left:calc(' + r(g.x0 - 21.4) + ' * var(--lx-u));width:calc(' + w + ' * var(--lx-u));--lx-d1:' + d1 + 'ms">' +
      SVG(r(g.x0) + ' 0 ' + w + ' 21', w, 21, '<path d="' + g.d + '"/>') + '</div>';
  });
  st.list.forEach((s, i) => {
    const top = r(21 - s.h), d2 = when(s.x, S) + 4;
    clip += '<div class="lx-st" style="left:calc(' + r(s.x - 21.4) + ' * var(--lx-u));top:calc(' + r(29 - s.h) + ' * var(--lx-u));width:calc(' + s.w + ' * var(--lx-u));height:calc(' + s.h +
      ' * var(--lx-u));--lx-c:var(--lx-c' + (i + 1) + ');--lx-d1:' + (300 + 48 * i) + 'ms;--lx-d2:' + d2 + 'ms"><div class="lx-si">' +
      SVG(r(s.x) + ' ' + top + ' ' + s.w + ' ' + s.h, s.w, s.h, '<path class="lx-sf" d="M' + r(s.x) + ' ' + top + 'H' + r(s.x + s.w) + 'V21H' + r(s.x) + 'Z"/><path class="lx-sp" d="' + s.text + '"/>') + '</div></div>';
  });
  clip += '</div>';
  return { ll, clip, S, ref: Math.ceil(Math.max(L.W, st.end) + 1.5) };
}
const ms = langParts('ms', B.ms, B.stMs), en = langParts('en', B.en, B.stEn);
const idxP = path.join(ROOT, 'index.html');
let html = fs.readFileSync(idxP, 'utf8');
const head = '<div class="lx-l0">' + SVG('0 0 23.333 23', 23.333, 23, '<path d="M0 21H23.333V23H0Z"/>') + '</div>' +
  '<div class="lx-box">' + SVG('0 0 20 20', 20, 20, '<path fill-rule="evenodd" d="' + B.box + '"/>') + '</div>';
const frame = '  <div class="lx-frame lx-lockup">' + ms.ll + en.ll + head + ms.clip + en.clip + '</div>';
html = html.replace(/^  <div class="lx-frame lx-lockup">.*$/m, () => frame);
html = html.replace(/(html\.lx-full #launch\{--lx-k:1;--lx-S:)[\d.]+(;--lx-ref:)\d+/, (m0, p, q) => p + ms.S + q + ms.ref);
html = html.replace(/html\.lx-full\.lx-en #launch\{--lx-S:[\d.]+;--lx-ref:\d+\}/, 'html.lx-full.lx-en #launch{--lx-S:' + en.S + ';--lx-ref:' + en.ref + '}');
// the static app-bar lockup: exactly what boot paints in Malay
const ctx = { window: {}, document: {} }; ctx.window.SM = { lang: () => 'ms' }; vm.createContext(ctx);
vm.runInContext('var SM = window.SM;' + fs.readFileSync(iconsP, 'utf8'), ctx);
const barSvg = ctx.window.SM.brand.lockup({ label: false, lang: 'ms' });
html = html.replace(/(<a class="brand" href="#\/" aria-label="[^"]*">)<svg class="logo-lockup[^]*?<\/svg>/, (m0, p) => p + barSvg);
fs.writeFileSync(idxP, html);
console.log('icons.js BR + index.html #launch written. ms S ' + ms.S + ' ref ' + ms.ref + ' · en S ' + en.S + ' ref ' + en.ref);
