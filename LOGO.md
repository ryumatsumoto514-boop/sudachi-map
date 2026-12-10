# Peta Keluar Sarang / Leaving the Nest Map — LOGO (Malaysia edition)

Owner: UI-A. Files: `assets/brand/*`, the brand block in `js/icons.js` (`SM.icon('logo')`, `SM.brand`),
the opening in `index.html` (#launch) and `js/launch.js`.
Do not hand-edit generated paths. To regenerate:

```
NODE_PATH=<dir with opentype.js> node tools/brand-gen.js > /tmp/brand.json   # geometry (needs the woff files of Be Vietnam Pro)
node tools/brand-launch.js /tmp/brand.json                                     # js/icons.js BR + index.html #launch, --lx-S/--lx-ref, static bar lockup
node tools/brand-assets.js                                                    # assets/brand/*.svg from js/icons.js
PUPPETEER_MODULE=/home/user/mapbuild/node_modules/puppeteer-core node tools/brand-png.js   # assets/brand/png/* (or PLAYWRIGHT_MODULE)
```

## 1. The idea

The v10 station sign (駅名標) stays: an ink station box, the name, and a green line that leaves the box and steps
up at 45°. The step is "leaving the nest"; a line runs both ways, so you can always come back.

The Japanese 巣 in the box is replaced by a **drawn nest**: an egg sitting in a shallow bowl of woven twigs,
knocked out of the ink box (one path, even-odd). It is flat, uses no detail below 0.75 units of the 20-unit box,
and still reads at 16 px as "something held in a bowl".

## 2. Geometry (units = 1/20 of the box)

- Box 20×20. Egg: ellipse centre (10, 7), radii 2.5 × 3.1. Nest: two woven bands (y 11.4–14.2 and 14.95–17.45),
  cut into five twig pieces by slanted gaps; the bowl curves in toward the bottom.
- Wordmark: Be Vietnam Pro 700, starts at x = 23.333.
  - ms "Keluar Sarang": size 13.6, baseline 17.6 (same as the English), groups Ke·lu·ar·Sa·rang, word ends at 116.493.
  - en "Leaving the Nest": size 13.6, baseline 17.6, word ends at 134.309.
- Line: 2 units thick, top at y 21; runs to the step S, steps up 4 units at 45° with rounded joins, runs on to W.
  ms S 118.693, W 128.364 · en S 136.509, W 146.18.

## 3. Lockups (`assets/brand`)

| file | use |
|---|---|
| `lockup-horizontal*.svg` | Malay name with the line (≥ 40 px tall): colophon, print, splash |
| `lockup-en*.svg` | English name with the line |
| `lockup-compact*.svg` | box + name, no line (small sizes) |
| `lockup-stacked*.svg` | Malay lockup with the English name under it (documents for partners) |
| `mark*.svg`, `mark-small*.svg` | the nest box alone |
| `app-icon.svg` / `app-icon-green.svg` | touch icon on paper / knocked out of green |
| `favicon-*.svg`, `favicon-data-uri.txt` | tab icon (index.html carries it as a data URI) |

Variants: default (ink #1b1b19 + green #0b6e44), `-mono` (ink only), `-reverse` (white on ink).
Clear space: half the box on every side. Minimum: box 16 px. The header shows the box and the line only below
520 px in Malay (the header buttons Keluar cepat · Kecemasan are long) and below 360 px in English (base.css).

## 4. In the app

- `SM.brand.lockup({ line, lang, label, cls, clipId })` → inline SVG (`.lg-box`, `.lg-word > .lg-gN`, `.lg-line`).
  The language defaults to the UI language. `SM.brand.mark()` → the 24-grid icon.
- App bar: `lockup({ label: false })`; the line is drawn by `.appbar .brand::after` from `--lk` (box px) and
  `--lw` (W for the current language). The static header in index.html is byte-identical to boot's output, so
  nothing repaints on start.
- Category marks are words in the same filled sign boxes (SM.CATS): Rumah · Wang · Pendidikan · Kerja · Dokumen ·
  Berbual / Home · Money · Study · Work · Papers · Talk. Long words get a smaller size (`--len`, base.css). Where a
  box is too small (map pins, chips, xs) the first letter is used (`SM.CATS[k].letter`: R W P K D B / H M S W P T).

## 5. Opening

Same structure and timing as v10: stamp (the nest box) → line wipe → six station signs with the category words →
train → the name rises letter group by letter group out of the line → FLIP into the header. The splash shows the
name in the current language (`html.lx-ms` / `html.lx-en`, set by the head gate), with the glossary tagline under
it. Coupling rules kept: 3 px header border, `.brand::after` with `--lk`, no `.appbar::before/after`,
`--paper #fbfaf6`; the inline styles in index.html mirror base.css.

## 6. Type

Be Vietnam Pro 500/700 (display, buttons, signs) and Noto Sans 400/700 (paragraphs), self-hosted woff2 in
`assets/fonts/` (latin, latin-ext, vietnamese subsets — Malay needs only latin, the only slice preloaded; OFL, licence files alongside). No font requests leave the
site (CSP `font-src 'self'`).
