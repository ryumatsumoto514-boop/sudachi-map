# FIND — report (2026-12-08)

## What I changed (only my files, SPEC §9; nothing committed or pushed)
- `js/match.js` — Vietnam area rule (SPEC §6): `usableIn(p, area)` → 'any' | 'pref' | false from `basis`, `pref` and 2-digit `for.areas`; 'other' = outside Vietnam (only records with no area). City, ward and Tokyo/Kanto paths are inert (isCity/cityOf/tokyoVersion return nothing); every old `SM.matchUtil` name still exists, plus `fold` and `catLabel`. Why-lines and summary in en/vi. `urgentIds` = curated ids (bluedragon-street, peacehouse, bao-ve-khan-cap, sos-youth-house, maisonchance-home; junior: 111, bao-ve-khan-cap, bluedragon-street) + `urgent`/`urgentJr` flags. It drops child-only lines for adults and shelters in another province, with a category rule as the fallback.
- `js/views/find.js` — all strings {en, vi}; six questions with Vietnamese stages, paths (vocational included), age bands and care types (centre / SOS village, home, temple / foster or relatives / other).
- Q3 (province): 34 provinces in North / Central / South groups, with "now includes …" under merged provinces. The type-ahead folds diacritics and finds old names ("binh duong" → TP. Hồ Chí Minh, "formerly Bình Dương").
- Find results: scope filter (all / national / your province / organisations), sort, and a crisis card built from `SM.data.sos`. Crisis words always show the hotlines first, also when the search finds nothing.
- `js/views/program.js` — en/vi strings; amount, who, how, where, docs/ask ({en,vi} via SM.L), caution, supporter, deadline, contact with zalo/facebook/chat/web, locations (`l.pref`), and sources with the checked date (SM.fmtDate).
- Hours parser reads "Mon–Fri 7:30–17:00", "24/7" and "7h30–17h". 1800 / 111 / 113 / 114 / 115 count as free.
- The show-staff card is always Vietnamese ("Em chào anh/chị…"). Long VND amounts get a smaller size and never break inside the number.
- `js/views/ask.js` — en/vi; it still says "nothing you type is sent anywhere". Crisis rows come from `SM.data.sos` grouped by kind (`KIND_GROUPS`), then the lexicon's `crisisIds`; urgent 113 / 115 / 114 cards; 111 first for children hurt at home. Crisis queries are never written to the URL.
- `js/search.js` — rewritten for Latin text, same API.
  - NFKC + diacritic fold (đ → d) that keeps string length, so highlighting works.
  - Whole-word phrase matching; neighbouring words count extra; light English stemming; one typo allowed.
  - Province names, old (merged) names and aliases (hcm / sài gòn / hn …).
  - Topic → category and kind boosts.
  - Crisis phrases typed with diacritics must match with diacritics ("từ từ" ≠ "tự tử"), and they have `not` exceptions ("mệt muốn chết", "bị đánh giá").
- `data/lexicon.js` — rewritten: 32 topics (vi + en phrases) wired to the real GOV/NGO ids, categories, plan tasks (`m-12:cccd` …) and tools. 8 crisis kinds; `crisisIds`; 8 starter chips + 8 junior chips; 3 tools.
- CSS: `find.css` (province groups, wrapping at 320 px, wrapping VND ranges), `program.css` (show card, long amounts), `ask.css` (best card stacks below 380 px).
  - Labels stay uppercase, as `base.css` sets for the Latin layout.

## Tests (headless Chrome, `python3 -m http.server 8102`, Playwright scripts in /tmp/find — not in the repo)
- Routes: #/find, #/find/q/1–6, #/find/results, #/find/cat/*, #/p/<id> (national, province, NGO, hotline), #/ask with queries such as "học bổng", "het tien", "no money", "scholarship", "tự tử", "bị xâm hại", "không có chỗ ở" and "bình dương việc làm".
- Each route in vi and en, at 390×844, 320×700 and 1280×800, as an adult and as a junior.
- Data: the real GOV/NGO data (60 records, 9 SOS lines), a fixture injected over the network in the test only, and empty data (programs, sos and lexicon all empty).
- Results: 0 page errors, 0 console errors from my files, 0 Japanese characters in `#view`, 0 horizontal overflow. Desktop keeps the v10 two columns (results: answers + filters | list; program: body | facts card; ask: box + results | examples).
- Interactive: answering Q1→Q3, province type-ahead (binh duong / hue / Hà Nội), the find search box with crisis words, ask typing.

## Known gaps
- `data/sos.js` has no `talk` or `home` group (GOV could not confirm a youth or mental-health line).
  - Suicide / distress for adults: only 113 / 115 / 114 plus "See all emergency contacts".
  - Children: 111.
  - Nowhere to stay: the shelter records, with 113 as the last resort.
- `data/learn.js` is still the Japanese v3 file, so the lexicon names no lesson ids (`l` is empty). Lessons are still found through their en/vi fields, by text and category.
- `SM.data.tools` (scripts / checks) is still Japanese; search only indexes the en/vi titles that lexicon.js gives the 3 tools.
- Only `vn-` ids were checked. Ids that do not exist are skipped silently.

## For other agents
- GOV: if a listening line (`group:'talk'`) or a youth shelter line (`group:'home'`) is ever confirmed, find and ask pick it up with no code change.
- LEARN: send lesson ids/categories so lexicon topics can point to them (`l: '…'`).
- ENGINE: `components.js` uses '：' in the pcard save aria-label (`t('ui.save') + '：'`). Japanese in an aria-label is not visible but is read aloud.
- Data agents: records may set `urgent` / `urgentJr` (nowhere to stay tonight) and `audience` (women, girls, disability, foreign, ethnic) to get a why-line.
