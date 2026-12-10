# SPEC-my — Malaysia edition (one round, 5 builders + critic)

Branch `malaysia` of sudachi-map, forked from `vietnam` (the live Vietnam edition, https://roi-to-map.vercel.app).
Working copy `/home/user/sudachi-map`, shared by all agents. **Never commit, push, or touch other branches or the
live sites.** The integrator commits and deploys. Read `SPEC-vn.md` too: everything there applies unless this file
changes it (replace "Vietnam" with "Malaysia", `vi` with `ms`). The `notes-vn/*.md` files explain how the Vietnam
round solved things; reuse those approaches.

## 1. Goal
Same app, same screens and features as the Vietnam edition, with **all content replaced by real, sourced Malaysia
information**, for young people (about 12–24) living in or leaving care in Malaysia: JKM children's homes (Rumah
Kanak-Kanak, Taman Sinar Harapan etc.), registered NGO / religious care centres (rumah anak yatim, pusat jagaan
under Akta Pusat Jagaan 1993), foster and kinship care (keluarga angkat / pelihara). UI in **Bahasa Melayu (default)
and English**, switchable. No Vietnamese and no Japanese anywhere in the UI or data (code comments may stay).

## 2. Content rules (same as SPEC-vn §2)
Never invent an organisation, number, address, amount, age limit, law or URL. Every record / hotline has
`source:{org,url,checked:'2026-12-10'}` from a page you opened. Unconfirmed fields `null`. Left-out items go in
your notes. Prefer `*.gov.my` (jkm.gov.my, kpwkm.gov.my, perkeso.gov.my, kwsp.gov.my, ptptn.gov.my, moe.gov.my,
mohe.gov.my, jtm.gov.my, jpn.gov.my, bheuu.gov.my, myhealth / moh.gov.my), lom.agc.gov.my for laws, state portals,
the organisation's own site. Amounts in RM. Check that facts are current for 2026 (e.g. national minimum wage,
STR/SARA payments, PTPTN rules, Child Act 2001 amendments).
Tone: plain, short, warm for 14–20-year-olds; address the reader as **"kamu"** (ms) / "you" (en). Put the official
term once (in `supporter` or "ask for" lines) so a young person can say it at a counter.

## 3. Languages
- Engine already switched: `SM.lang()` → `'ms'` (default) or `'en'`; `SM.tx(en, ms)`; missing `ms` falls back to `en`.
- String tables and data objects: `{ en, ms }`. **Replace every `vi` member with `ms`** (delete `vi`).
  `SM.L(obj)` picks one. Body class `lang-ms`, `<html lang="ms">`.
- Dates: `8 Dec 2026` (en) / `8 Dis 2026` (ms, Malay month abbreviations Jan Feb Mac Apr Mei Jun Jul Ogo Sep Okt Nov Dis).
- Money: replace `SM.fmtVND` with **`SM.fmtRM(n)`** → `RM1,700` (both languages; `RM1,700.50` when there are cents),
  `{short:true}` → `RM1.7k`. Keep `SM.fmtVND` as an alias only until all callers are moved, then delete it.
- `tools/strings-check.js`: checks `no-ms`, `no-en`, Vietnamese/Japanese characters anywhere = error, ms strings
  identical to English flagged (except names, numbers, acronyms).

### Glossary (use these exact words; flag any you think sound wrong in your notes)
| Concept | ms | en |
| --- | --- | --- |
| App name | Peta Keluar Sarang | Leaving the Nest Map |
| Short name (header) | Keluar Sarang | Leaving the Nest |
| Tagline | Untuk kamu yang tinggal di rumah kanak-kanak, pusat jagaan atau keluarga angkat — dan yang sudah keluar | For young people living in, or leaving, children's homes and foster families |
| Tabs | Utama · Cari · Peta · Tugasan · Belajar · Tanya | Home · Find · Map · To-do · Learn · Ask |
| SOS | Kecemasan | SOS |
| Quick exit | Keluar cepat | Quick exit |
| Save / saved | Simpan / Disimpan | Save / Saved |
| Categories | Rumah · Wang · Pendidikan · Kerja · Dokumen · Berbual (letters R W P K D B) | Home · Money · Study · Work · Papers · Talk |
| Leaving day | Hari keluar | Leaving day |
| care leaver | orang muda yang sudah keluar dari jagaan | care leaver |
| children's home | rumah kanak-kanak / pusat jagaan | children's home / care centre |
| foster family | keluarga angkat | foster family |
| welfare office | Pejabat Kebajikan Masyarakat Daerah (JKM) | district welfare office (JKM) |
| staff | penjaga / kakitangan | staff / carer |
| free | percuma | free |
| Source · checked | Sumber · disemak | Source · checked |
| Nothing you type is sent | Apa yang kamu taip tidak dihantar ke mana-mana | Nothing you type is sent anywhere |

## 4. Brand & look
Keep the Vietnam edition's look, nest-mark logo, fonts (Be Vietnam Pro + Noto Sans cover Malay), opening animation
structure (six category words as stations, name in current language). Quick exit target: a weather search in Malay
(`https://www.google.com/search?q=cuaca`). Update `index.html` meta, title, CSP unchanged.

## 5. Areas (MAP owns `data/areas.js`)
`SM.data.prefs` = 16 units, code = ISO 3166-2:MY / state code:
01 Johor · 02 Kedah · 03 Kelantan · 04 Melaka · 05 Negeri Sembilan · 06 Pahang · 07 Pulau Pinang · 08 Perak ·
09 Perlis · 10 Selangor · 11 Terengganu · 12 Sabah · 13 Sarawak · 14 W.P. Kuala Lumpur · 15 W.P. Labuan ·
16 W.P. Putrajaya. Each `{ code, name:'Johor', short, en, type:'state'|'ft', region:'north'|'central'|'south'|'east'|'borneo' , merged:[] }`
(regions: north 02 07 08 09; central 05 10 14 16; south 01 04; east 03 06 11; borneo 12 13 15). `merged` = common
alternative spellings for search (e.g. 'Penang', 'KL', 'Kuala Lumpur', 'Malacca', 'NS'). Records: basis
`national | pref | npo`, `pref:'10'`, `for.areas` 2-digit codes. No district level in the picker.

## 6. Question codes (labels by UI-B)
- stage: `jhs12` Tingkatan 1–2 · `jhs3` Tingkatan 3 · `hs12` Tingkatan 4 · `hs3` Tingkatan 5 (SPM year) ·
  `left0` left care < 1 yr · `left1` left care 1+ yrs · `nohs` not in school. (Pre-U/Form 6/matriculation counts as `study` path.)
- path: `hs` continue to Form 4 / vocational (KV, TVET) after Form 3 · `study` Form 6, matriculation, diploma, degree, TVET · `work` · `unsure`.
- care: `facility` JKM children's home · `jhome` NGO / religious care centre · `foster` foster or kinship family · `other` · `skip`.
- age bands unchanged. cats unchanged keys.

## 7. Records, SOS
Schemas exactly as SPEC-vn §7–8 (text objects `{en, ms}`; `contact` may add `whatsapp` url). Coordinates via the
organisation's own map link, else Nominatim (1 req/s, UA `sudachi-map-build`). SOS must include 999, 112 (mobile),
Talian Kasih 15999 (and WhatsApp 019-261 5999 if confirmed), Befrienders KL, other lines confirmed active 2025–26
(e.g. MIASA, Talian HEAL 15555, Women's Aid Organisation hotline, child-abuse lines). Verify each.

## 8. Ownership (edit only your files; requests in `notes-my/<AGENT>.md`)
| Agent | Owns |
| --- | --- |
| UI-A | index.html, js/core.js, js/boot.js, js/components.js, js/icons.js, js/motion.js, js/launch.js, js/views/home.js, js/views/about.js, js/views/plan.js, css/base.css, css/home.css, css/launch.css, css/motion.css, css/plan.css, assets/ (not illus), tools/, README.md, LOGO.md, DESIGN.md |
| UI-B | js/views/find.js, js/views/program.js, js/match.js, js/views/ask.js, js/search.js, js/views/learn.js, js/views/tools.js, js/illus.js, css/find.css, css/program.css, css/ask.css, css/learn.css, data/lexicon.js |
| MAP | js/views/map.js, css/map.css, data/areas.js, data/geo.js, data/map/**, js/vendor/** (build kit in /home/user/mapbuild — reuse its scripts, new raw data in a new folder) |
| GOV | data/sos.js, new data/programs-my-national.js, data/programs-my-states.js, data/programs-my-ngo.js (the integrator swaps the script tags and deletes data/programs-vn-*.js) |
| CONTENT | data/learn.js (~19 lessons), data/tools.js (money tool presets: national minimum wage, typical costs only if officially published e.g. DOSM, else user input; checklists/scripts), data/timeline.js (~56 roadmap tasks: MyKad at 12 and renewal at 18, birth certificate, JPN, bank account & age, EPF/KWSP and SOCSO/PERKESO when working, STR/SARA eligibility, PTPTN, SPM timing, UPU applications, TVET, when JKM care ends (Child Act 2001: age 18, extension), aftercare, renting (deposit 2+1), phone line in own name, MySejahtera/MyDigital ID if relevant) |
NGO records: GOV writes them too, in data/programs-my-ngo.js (GOV researches government first, then NGOs).

## 9. Testing
Serve with `python3 -m http.server <port>` (UI-A 8201, UI-B 8202, MAP 8205). Headless Chrome via puppeteer-core in
/home/user/mapbuild/node_modules (`/usr/bin/google-chrome`); `/home/user/qa/smoke.js` is a route smoke test
(edit its port). Check both languages, 320 / 390 / 1280 px, no console errors, no Vietnamese or Japanese characters
in `document.body.innerText` (Vietnamese test: /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i), no overflow.

## 10. Done = `notes-my/<AGENT>.md` ≤60 lines (changes, counts, gaps, requests) + a 10-line reply.
