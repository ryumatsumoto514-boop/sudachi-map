#!/usr/bin/env node
/* Peta Keluar Sarang — renders assets/brand/png/* from the SVGs written by tools/brand-assets.js, with headless Chrome
   through Playwright (needs the playwright package and a Chrome: PLAYWRIGHT_MODULE / CHROME env vars override).
   node tools/brand-png.js */
'use strict';
const fs = require('fs');
const path = require('path');
// Playwright if it is there; otherwise puppeteer-core (PUPPETEER_MODULE, e.g. /home/user/mapbuild/node_modules/puppeteer-core)
let chromium = null, puppeteer = null;
try { chromium = require(process.env.PLAYWRIGHT_MODULE || 'playwright').chromium; }
catch (e) { puppeteer = require(process.env.PUPPETEER_MODULE || 'puppeteer-core'); }
const ROOT = path.resolve(__dirname, '..');
const DIR = path.join(ROOT, 'assets', 'brand');
// [svg, png, width] (height follows the viewBox)
const JOBS = [
  ['favicon-16.svg', 'favicon-16.png', 16], ['favicon-32.svg', 'favicon-32.png', 32],
  ['app-icon.svg', 'app-icon-180.png', 180], ['app-icon.svg', 'app-icon-512.png', 512],
  ['mark.svg', 'mark-1024.png', 1024], ['lockup-compact.svg', 'lockup-compact-1200.png', 1200],
  ['lockup-horizontal.svg', 'lockup-horizontal-2400.png', 2400], ['lockup-horizontal-mono.svg', 'lockup-horizontal-mono-2400.png', 2400],
  ['lockup-horizontal-reverse.svg', 'lockup-horizontal-reverse-2400.png', 2400], ['lockup-en.svg', 'lockup-en-2400.png', 2400],
  ['lockup-stacked.svg', 'lockup-stacked-1600.png', 1600]
];
(async () => {
  const b = chromium ? await chromium.launch({ executablePath: process.env.CHROME || undefined })
    : await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: 'new' });
  const p = await b.newPage();
  if (!chromium) p.setViewportSize = sz => p.setViewport(sz);
  for (const [src, out, w] of JOBS) {
    const s = fs.readFileSync(path.join(DIR, src), 'utf8');
    const vb = s.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
    const h = Math.round(w * vb[3] / vb[2]);
    await p.setViewportSize({ width: w, height: h });
    await p.setContent('<style>html,body{margin:0;background:transparent}svg{display:block;width:' + w + 'px;height:' + h + 'px}</style>' + s);
    await p.screenshot({ path: path.join(DIR, 'png', out), omitBackground: true });
  }
  for (const f of fs.readdirSync(path.join(DIR, 'png'))) if (!JOBS.some(j => j[1] === f)) fs.unlinkSync(path.join(DIR, 'png', f));
  await b.close();
  console.log('wrote ' + JOBS.length + ' PNGs to assets/brand/png');
})();
