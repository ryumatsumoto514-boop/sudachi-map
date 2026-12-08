#!/usr/bin/env node
/* Bản đồ Rời Tổ — writes assets/brand/*.svg from the geometry in js/icons.js (SM.brand.data), so the files and the
   app can never drift apart. node tools/brand-assets.js   (then tools/brand-png.js for the PNG copies, optional)
   Colours: ink #1b1b19, green #0b6e44, paper #fbfaf6. Geometry: tools/brand-gen.js -> js/icons.js. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'assets', 'brand');
const ctx = { SM: {}, document: {} };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'icons.js'), 'utf8'), ctx);
const BR = ctx.SM.brand.data;

const INK = '#1b1b19', GREEN = '#0b6e44', PAPER = '#fbfaf6', WHITE = '#ffffff';
const NAME = { vi: 'Bản đồ Rời Tổ', en: 'Leaving the Nest Map' };

function svg(vb, title, desc, body) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" role="img" aria-labelledby="t">\n' +
    '<title id="t">' + title + '</title>\n<desc>' + desc + '</desc>\n' + body + '</svg>\n';
}
function g(tx, s, inner) { return '<g transform="translate(' + tx[0] + ' ' + tx[1] + ') scale(' + s + ')">' + inner + '</g>'; }
const box = c => '<path fill="' + c + '" fill-rule="evenodd" d="' + BR.box + '"/>';
const word = (lg, c) => '<g fill="' + c + '">' + BR[lg].g.map(d => '<path d="' + d + '"/>').join('') + '</g>';
const line = (lg, c) => { const L = BR[lg].line; return '<g fill="' + c + '"><path d="' + L.run1 + '"/><path d="' + L.step + '"/><path d="' + L.run2 + '"/></g>'; };

const files = {};
const variants = [['', INK, GREEN, null, 'on white'], ['-mono', INK, INK, null, 'one colour'], ['-reverse', WHITE, WHITE, INK, 'reversed on ink']];

// the mark: the nest box alone (20-unit box), padded 2 units
for (const [suf, ink, , bg, note] of variants) {
  const bgr = bg ? '<rect x="-2" y="-2" width="24" height="24" fill="' + bg + '"/>' : '';
  files['mark' + suf + '.svg'] = svg('-2 -2 24 24', NAME.vi, 'The nest box: an egg in a woven nest, knocked out of an ink station box. ' + note, bgr + box(ink) + '\n');
}
// horizontal lockups with the line (vi and en); compact = no line (the app bar)
for (const lg of ['vi', 'en']) {
  const W = BR[lg].line.W;
  for (const [suf, ink, green, bg, note] of variants) {
    const bgr = bg ? '<rect x="-4" y="-4" width="' + (W + 8) + '" height="31" fill="' + bg + '"/>' : '';
    const name = lg === 'vi' ? 'lockup-horizontal' : 'lockup-en';
    files[name + suf + '.svg'] = svg('-4 -4 ' + (W + 8) + ' 31', NAME[lg], 'Station-sign lockup: nest box, name, and the green line that steps up. ' + note,
      bgr + box(ink) + word(lg, ink) + line(lg, green) + '\n');
  }
  if (lg === 'vi') for (const [suf, ink, , bg, note] of variants) {
    const w = BR.vi.w;
    const bgr = bg ? '<rect x="-4" y="-4" width="' + (w + 8) + '" height="28" fill="' + bg + '"/>' : '';
    files['lockup-compact' + suf + '.svg'] = svg('-4 -4 ' + (w + 8) + ' 28', NAME.vi, 'Compact lockup without the line (small sizes, app bar). ' + note, bgr + box(ink) + word('vi', ink) + '\n');
  }
}
// stacked: Vietnamese lockup over the English name, both on one line system
for (const [suf, ink, green, bg, note] of variants) {
  const W = BR.vi.line.W;
  const bgr = bg ? '<rect x="-4" y="-4" width="' + (W + 8) + '" height="47" fill="' + bg + '"/>' : '';
  files['lockup-stacked' + suf + '.svg'] = svg('-4 -4 ' + (W + 8) + ' 47', NAME.vi + ' — ' + NAME.en, 'Stacked: the Vietnamese lockup with the English name under it. ' + note,
    bgr + box(ink) + word('vi', ink) + line('vi', green) + g([0, 27], 0.62, '<g transform="translate(-23.333 0)">' + word('en', ink) + '</g>') + '\n');
}
// app icons: the box on paper / the box knocked out of green
files['app-icon.svg'] = svg('0 0 180 180', NAME.vi, 'App icon: ink nest box on paper', '<rect width="180" height="180" fill="' + PAPER + '"/>' + g([30, 30], 6, box(INK)) + '\n');
files['app-icon-green.svg'] = svg('0 0 180 180', NAME.vi, 'App icon on brand green: white box, nest knocked out to the green', '<rect width="180" height="180" fill="' + GREEN + '"/>' + g([30, 30], 6, box(WHITE)) + '\n');
// favicons: the box edge to edge
files['favicon-32.svg'] = svg('0 0 20 20', NAME.vi, 'favicon', box(INK) + '\n');
files['favicon-16.svg'] = files['favicon-32.svg'];
files['mark-small.svg'] = files['favicon-32.svg'];
files['mark-small-mono.svg'] = files['favicon-32.svg'];
files['mark-small-reverse.svg'] = svg('0 0 20 20', NAME.vi, 'small mark reversed', box(WHITE) + '\n');

const fav = '<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 20 20\'><path fill=\'' + INK + '\' fill-rule=\'evenodd\' d=\'' + BR.box + '\'/></svg>';
files['favicon-data-uri.txt'] = 'data:image/svg+xml,' + fav.replace(/</g, '%3C').replace(/>/g, '%3E').replace(/#/g, '%23').replace(/"/g, "'") + '\n';

// retired from the Japanese edition
for (const f of ['mark-animated.svg', 'brand-snippets.txt']) { try { fs.unlinkSync(path.join(OUT, f)); } catch (e) { } }
for (const f of Object.keys(files)) fs.writeFileSync(path.join(OUT, f), files[f]);
console.log('wrote ' + Object.keys(files).length + ' files to assets/brand');
