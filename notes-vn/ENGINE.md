# ENGINE — Vietnam edition report

## Changed (only ENGINE files)
- **i18n**: every table in core.js, components.js, boot.js, views/home.js, views/about.js is `{en, vi}` (ja/jr gone);
  inline Japanese/`en()` ternaries replaced; Latin layout always on; `<html lang>` and `html.lx-vi|lx-en` follow
  the language. Furigana engine is no-ops (`SM.applyRuby`, `SM.fitRuby`), the setting row is gone.
- **core.js**: `SM.fmtVND(n, {short})` → `5.000.000 ₫` / `5,000,000 VND`, `5 triệu ₫` / `5M VND`; `SM.updated` 2026-12-08.
- **components.js**: `SM.CATS` words (Nhà ở · Tiền · Học tập · Việc làm · Giấy tờ · Trò chuyện / Home · Money · Study ·
  Work · Papers · Talk), `.letter` = first letter (map pins, chips), `.mark` = word; `catIcon` draws the word sign.
  Amount emphasis (`amountHtml`) and `normAmount` understand ₫/đồng/VND/triệu/nghìn/tỷ/M/K; free = 1800 numbers;
  months text in Vietnamese.
- **Shell (boot.js + index.html)**: header = lockup · Thoát nhanh · Khẩn cấp/SOS · `VI|EN` toggle · settings.
  Static header in index.html is byte-identical to boot's output (verified: nodes are kept, nothing repaints).
  Settings: language (segmented), big text, dark, reduced motion, supporter notes, erase. Quick exit → Google
  "thời tiết", also Esc×2 (tested).
- **SOS sheet + home "Muốn nói chuyện ngay?"** render from `SM.data.sos` (§8): groups in data order, `danger` group as
  big red cards, copy button, `also.zalo/web/chat` links (https only), footer date = newest `source.checked`.
  Home shows up to 5 lines from groups talk/abuse/home/money. No Japanese numbers anywhere. `#sos-static`
  (before boot / no JS) lists 113, 115, 114, 111 bilingually; `<noscript>` too.
- **Fonts**: Google Fonts removed; 12 woff2 (Be Vietnam Pro 500/700, Noto Sans 400/700 × latin, latin-ext,
  vietnamese) + OFL files in `assets/fonts/`; CSP `font-src 'self'`; two preloads; display line-height 1.28,
  headings 1.34 for stacked diacritics.
- **Brand**: nest box (egg in a woven bowl, even-odd knock-out) replaces 巣; lockups vi "Rời Tổ" / en "Leaving the
  Nest" with the stepped line; `SM.brand.lockup({line, lang})`, `SM.brand.data.{vi,en}` hold glyph + line paths.
  Opening (?lx=1) keeps v10 timing/coupling; stations show the six category words; tagline from glossary.
  `assets/brand/*.svg` + `png/` regenerated (tools/brand-gen.js → icons.js → tools/brand-assets.js → tools/brand-png.js).
  LOGO.md rewritten; DESIGN.md has a Vietnam header note.
- **Home**: glossary tagline, "Tìm những hỗ trợ dành cho bạn, / rồi làm từng việc một.", three stations, colophon
  (Economix JP, checked 8/12/2026, program/hotline counts from data, no ads, nothing typed is sent, independent guide).
- **About**: Economix JP (Tokyo high-school student organisation), listing rules, sources/checking policy, privacy,
  coverage per province (34, from `SM.data.prefs`/areas), formal colophon, "independent guide" line.
- **tools**: strings-check.js now checks no-vi / no-en, Japanese chars in en/vi (error), vi strings that look
  English; build.py comments + `SM_DIST=` to build elsewhere (bundle verified with fonts, served from a temp copy).
  README.md is a short English description.

## Tested (headless Chrome via Playwright, port 8101)
Home, SOS sheet, settings, about, ?lx=1 opening (frames 0.4–4.5 s), language toggle, dark + big text, quick exit;
vi and en; 390×844, 1280×800, 320×640. No console errors, no page errors, no Japanese in `body.innerText`, no
horizontal overflow at 320 (fixed: tab label "Việc cần làm" wraps ≤379 px; hotline hours wrap).
Other routes (find/ask/map/plan/learn/tools) load without errors from my files.

## strings-check now (not ENGINE's files)
- `entries without vi`: 393 — js/views/tools.js 147, learn.js 131, map.js 115 (still ja/en tables at test time).
- `en/vi with Japanese`: 1 in js/views/tools.js. `vi looks English`: 1 in js/views/program.js.
- missing keys: `pg.local.call`, `pg.local.callLong` used in js/views/program.js:457-458 but no longer defined.

## For other agents
- **FIND (ask.js / program.js)**: SOS keys are now `sos.113`, `sos.115`, `sos.111`, `sos.114` (old `sos.110/119` are gone).
  Re-add `pg.local.call` / `pg.local.callLong` in program.js.
- **Data agents**: format money with `SM.fmtVND`; amount strings like "5 triệu ₫" / "5,000,000 VND" are emphasised
  automatically.
- **MAP**: pins should use `SM.CATS[k].letter` (one letter); `SM.CATS[k].mark` is the full word.
- **PLAN**: `SM.brand.data.vi/en` carry glyph paths (`g`) and the line (`line.run1/step/run2`, W) for the canvas sheet.
- **ILLUS**: home hero art box `.h-art` shows the existing picture; nothing needed from ENGINE.
- `SM.CATS[k].ja` is kept as a non-enumerable getter (current-language label) for old callers; prefer `SM.L(c.name)`.

## Known gaps
- About's per-province list shows 0 for every province until `data/programs-vn-provinces.js` has records.
- Japanese remains only in code comments of ENGINE files (never rendered).
- The nest mark at 16 px is a white blob in a bowl; fine as a favicon, judged legible at ≥ 20 px.
