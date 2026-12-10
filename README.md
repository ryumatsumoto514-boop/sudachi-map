# Peta Keluar Sarang — Leaving the Nest Map (Malaysia edition)

A static web app by Economix JP (a financial-education group run by high-school students in Tokyo) for young
people in Malaysia who live in, or are leaving, children's homes (JKM and NGO / religious care centres) and foster
or kinship families. It helps them find support they can use, see it on a map, turn it into a to-do list, and learn
money basics. Bahasa Melayu first, with English. Forked from the Vietnam edition.

- No build step needed: open `index.html` through any static server (`python3 -m http.server`).
  `python3 tools/build.py` writes an optional bundled copy to `dist/`.
- No login, no tracking, no ads. Nothing you type is sent anywhere; answers stay on the device.
- Fonts are self-hosted: Be Vietnam Pro and Noto Sans (SIL Open Font License, `assets/fonts/OFL-*.txt`).
- Map library: MapLibre GL JS (BSD-3-Clause, `js/vendor/maplibre-gl.LICENSE.txt`).
- Every program and hotline links to its official source with the date it was last checked.
  This is an independent guide, not a government or counselling service.
- Checks: `node tools/strings-check.js` (string tables in English and Malay; Vietnamese / Japanese characters anywhere).
- Brand: `tools/brand-gen.js` → `tools/brand-launch.js` → `tools/brand-assets.js` → `tools/brand-png.js` (see LOGO.md).
