# SPEC-vn — Vietnam edition of 巣立ちマップ (one round, 7 builders + critic)

Branch `vietnam` of github.com/ryumatsumoto514-boop/sudachi-map, forked from `site` 6eac6cf (v10, live in Japan).
Working copy: `/home/user/sudachi-map` (shared by all agents). **Never push, never commit, never touch the `site`
branch or https://sudachi-map-app.vercel.app.** The integrator commits and deploys.

## 1. Goal

A Vietnam edition for young people (about 12–24) living in, or leaving, alternative care in Vietnam: state social
protection centres, SOS Children's Villages and other NGO / religious homes (mái ấm, chùa), foster and kinship
care. Same app, same screens, same framework and features as the Japanese v10 (home, Find + questions +
results + program page, Map, Roadmap (やること/plan), Learn (まなぶ) + money tool, Ask (きく, on-device search), SOS
sheet, quick exit, settings, opening animation, motion layer, desktop two-column layouts). **All content is
replaced with real Vietnam information.** UI in **Vietnamese (default) and English**, switchable. No Japanese
anywhere in the UI or data (code comments may stay Japanese).

The owner (Ryu, a Japanese high-school student leading Economix JP) cares most about: wording and where text sits
("the most important part"); very easy to understand; not "AI-looking" (no generic rounded cards, no emoji or
symbol icons); white/light paper background; visible animations; desktop (≥1100 px) must use the width well.

## 2. Hard rules for content

- **Never invent** an organisation, phone number, address, amount, age limit, law number or URL. Every record
  and every hotline has `source: { org, url, checked: '2026-12-08' }` pointing at a page you actually opened
  (official government / law database / the organisation's own site / UN agency). Unconfirmed fields are `null`.
  If an organisation cannot be confirmed as currently operating (2025–2026 activity), leave it out and list it
  in your notes file under "left out".
- Vietnam reorganised its government in 2025: 63 provinces → **34** (in force 1 July 2025), district level
  abolished (province → commune/ward), MOLISA merged into the Ministry of Home Affairs, and social protection /
  child affairs moved to other ministries (verify which: e.g. Ministry of Health). Check every "who runs this"
  against 2025–2026 pages. Prefer `thuvienphapluat.vn`, `vbpl.vn`, `chinhphu.vn`, ministry and provincial
  portals (`*.gov.vn`), `vbsp.org.vn`, `baohiemxahoi.gov.vn`, organisation sites.
- Amounts in VND, with the legal basis (decree number) in the supporter field.
- Tone: plain, short, warm, for a 14–20-year-old. Address the reader as **"bạn"** (vi) / "you" (en). Short
  sentences. No bureaucratic Sino-Vietnamese where an everyday word exists; give the official term once in the
  supporter / "ask for" lines so a young person can say it at a counter.

## 3. Languages (engine already changed in js/core.js)

- `SM.lang()` → `'vi'` (default) or `'en'`. `SM.latin()` → true. `SM.tx(en, vi)` for inline text.
- String tables: `SM.strings({ key: { en: '…', vi: '…' } })`. **Delete the `ja` and `jr` members** as you go
  (fallback is en). Data objects: `{ en, vi }` everywhere (`SM.L(obj)` picks one).
- The junior wording mode (`jr`) is gone; junior *logic* (stage jhs12/jhs3, age a12 hides adult-only records)
  stays.
- Old checks `lang() === 'en'` were about Latin layout vs Japanese; replace them with the Latin branch
  (or `SM.latin()`), and make the TEXT in that branch bilingual (`SM.tx` / string keys). Old `en() ? 'x' : 'y'`
  ternaries → `SM.tx('English', 'Tiếng Việt')` or a string key.
- Furigana (ruby) is removed: the setting row is hidden; `data/ruby.js` is deleted.
- Dates: `SM.fmtDate` gives `8 Dec 2026` (en) / `8/12/2026` (vi). Money: ENGINE adds
  `SM.fmtVND(n)` → `5.000.000 ₫` (vi) / `5,000,000 VND` (en); `SM.fmtVND(n, {short:true})` → `5 triệu ₫` / `5M VND`.
- `tools/strings-check.js` must pass with "no-vi / no-en" checks (ENGINE updates the tool: no-ja checks off,
  no-vi on, a `vi` string must contain Vietnamese, flag Japanese characters anywhere in en/vi).

### Glossary (use these exact words)

| Concept | vi | en |
| --- | --- | --- |
| App name | Bản đồ Rời Tổ | Leaving the Nest Map |
| Short name (header) | Rời Tổ | Leaving the Nest |
| Tagline (home hero) | Cho bạn đang sống ở trung tâm, mái ấm, gia đình nhận nuôi — và bạn đã rời đi | For young people living in, or leaving, children's homes and foster families |
| Tabs | Trang chủ · Tìm · Bản đồ · Việc cần làm · Học · Hỏi | Home · Find · Map · To-do · Learn · Ask |
| SOS button | Khẩn cấp | SOS |
| Quick exit | Thoát nhanh | Quick exit |
| Save / saved | Lưu / Đã lưu | Save / Saved |
| Categories (sign words) | Nhà ở · Tiền · Học tập · Việc làm · Giấy tờ · Trò chuyện | Home · Money · Study · Work · Papers · Talk |
| Leaving day (やること anchor) | Ngày rời tổ | Leaving day |
| care leaver | bạn đã rời nơi chăm sóc | care leaver / young person who left care |
| state social protection centre | trung tâm bảo trợ xã hội / cơ sở trợ giúp xã hội | social protection centre |
| alternative care / foster | chăm sóc thay thế · gia đình nhận chăm sóc | alternative care · foster family |
| hotline | đường dây nóng / tổng đài | hotline |
| staff / caregiver | cô chú ở trung tâm / người chăm sóc | staff / carer |
| free | miễn phí | free |
| Official source / checked | Nguồn chính thức · kiểm tra ngày | Source · checked |
| "Nothing you type is sent anywhere" | Những gì bạn nhập không được gửi đi đâu cả | Nothing you type is sent anywhere |

## 4. Brand & look (ENGINE)

- Keep v10 tokens: paper `#FBFAF6`, ink, green line, filled signs, 3 px header line, motion layer.
- Logo: same 駅名標 station-sign shape, green line stepping up; the 巣 box becomes a **small drawn nest mark**
  (SVG, 2–3 strokes: a shallow bowl of crossing twigs, optional small circle/egg; no emoji, no clip-art).
- Category marks: the kanji 住金学働手話 become the short words in §3 set in the sign box (one word, bold, tight
  tracking; letter marks only where a box is too small, e.g. map pins → first letter).
- Opening: same timing/structure (stamp → line wipe → stations → train → name → FLIP into header); the stamp is
  the nest mark, stations show the six category words, name text is the app name in the current language.
  Keep the coupling rules in the v10 notes (3 px header border, `.brand::after --lk`, no `.appbar::before/after`,
  `--paper #fbfaf6`; launch inline styles mirror them).
- Fonts, **self-hosted** under `assets/fonts/` (no Google Fonts requests; tighten the CSP to `font-src 'self'`):
  **Be Vietnam Pro** 500/700 (display, buttons, signs) and **Noto Sans** 400/700 (paragraphs), latin +
  latin-ext + vietnamese subsets, woff2, `font-display: swap`. Both OFL; keep the licence files.
- `<html lang>` follows the language. Language switch: a compact `VI | EN` toggle in the header (always visible)
  and in Settings.

## 5. Areas (contract — MAP owns `data/areas.js`, everyone uses it)

- `SM.data.prefs` = the 34 province-level units, code = official 2-digit code (Quyết định 19/2025/QĐ-TTg):
  01 Hà Nội · 04 Cao Bằng · 08 Tuyên Quang · 11 Điện Biên · 12 Lai Châu · 14 Sơn La · 15 Lào Cai ·
  19 Thái Nguyên · 20 Lạng Sơn · 22 Quảng Ninh · 24 Bắc Ninh · 25 Phú Thọ · 31 Hải Phòng · 33 Hưng Yên ·
  37 Ninh Bình · 38 Thanh Hóa · 40 Nghệ An · 42 Hà Tĩnh · 44 Quảng Trị · 46 Huế · 48 Đà Nẵng · 51 Quảng Ngãi ·
  52 Gia Lai · 56 Khánh Hòa · 66 Đắk Lắk · 68 Lâm Đồng · 75 Đồng Nai · 79 TP. Hồ Chí Minh · 80 Tây Ninh ·
  82 Đồng Tháp · 86 Vĩnh Long · 91 An Giang · 92 Cần Thơ · 96 Cà Mau.
  Each: `{ code, name: 'Thành phố Hà Nội', short: 'Hà Nội', en: 'Hanoi', type: 'city'|'province', region: 'north'|'central'|'south', merged: ['Hà Giang', …] /* old provinces, for search */ }`.
  Regions: **north** 01 04 08 11 12 14 15 19 20 22 24 25 31 33 37;
  **central** 38 40 42 44 46 48 51 52 56 66 68; **south** 75 79 80 82 86 91 92 96.
- `SM.data.areas` = the same 34 entries (no communes; there is no district level any more). `answers.area` is a
  2-digit code, `'other'` (outside Vietnam) or null. Keep `SM.matchUtil` API names; `isCity()` is always false.
- Records: `basis: 'national' | 'pref' | 'npo'` (`'pref'` = a province's own office or program, with `pref: '79'`);
  `for.areas: []` = all of Vietnam, `['79']` = that province only. NGO records with offices in several provinces:
  `for.areas` lists them (or `[]` if they serve everyone by phone/online), `locations[]` one per office.
- Search must fold Vietnamese diacritics (`đ`→`d`, NFD strip marks) so "ha noi", "dong nai", "hoc bong" match.
  Old province names in `merged` must find the new unit ("Bình Dương" → TP. Hồ Chí Minh).

## 6. Questions / answer codes (FIND owns the labels; data agents tag records with these codes)

- stage: `jhs12` Lớp 6–8 · `jhs3` Lớp 9 (the grade-10 entrance exam year) · `hs12` Lớp 10–11 · `hs3` Lớp 12 ·
  `left0` left care < 1 year · `left1` left care 1+ years · `nohs` not in school.
- path: `hs` want to go to upper secondary (THPT) or vocational school after grade 9 · `study` university,
  college or vocational training (học nghề / cao đẳng / đại học) · `work` · `unsure`.
- age bands: a12 12–14 · a15 15–17 · a18 18–19 · a20 20–22 · a23 23+.
- care: `facility` state social protection centre · `jhome` SOS Children's Village / NGO or religious home ·
  `foster` foster family or relatives (kinship) · `other` · `skip`.
- cat: housing money education work procedures consult (unchanged keys).

## 7. Program record (data agents) — same schema as v10 `data/programs-vn-national.js` (the old Japanese file,
read it for the shape, then replace its content entirely)

```
{ id: 'vn-…' (kebab, unique, ASCII), name:{en,vi}, hook:{en,vi} (the problem in the reader's words),
  summary:{en,vi} (2 sentences), cat:[…], kind:'grant'|'loan'|'loan_forgivable'|'service'|'consult'|'right'|…
  (keep v10 kinds), basis, pref?, right:bool, amount:{en,vi}|null, repay:'none'|'yes'|'conditional'|null,
  who:{en,vi}, how:{en,vi}, where:{en,vi}, docs:[{en,vi}], ask:[{en,vi}] (what to say at the counter),
  caution:{en,vi}|null, supporter:{en,vi} (precise legal detail + decree numbers, for staff),
  effort:'low'|'mid'|'high', for:{stages,paths,care,careOnly,age:{min,max},areas},
  deadline:{en,vi,leaveMonths?,months?,always?}|null,
  contact:{phone,phoneLabel:{en,vi}|null,line:null,chat:url|null,web,hours:{en,vi}|null, zalo?:url|null, facebook?:url|null},
  locations:[{name, pref:'79', addr (Vietnamese, as published), lat, lng, phone, hours:{en,vi}|null, note:{en,vi}|null}],
  source:{org,url,checked}, sources2:[{org,url}] }
```
Coordinates: from the organisation's own map link if it has one, else OpenStreetMap Nominatim (one request per
second, generic User-Agent `sudachi-map-build`, no personal data in requests); round to 6 decimals; if not
findable to street level, leave the location out of the map (`lat/lng null`) but keep the address.

## 8. SOS / hotlines contract (`data/sos.js`, GOV owns; ENGINE renders it in the SOS sheet and on home's
"talk now" block; FIND/ASK may link to it)

```
SM.data.sos = { groups: [ { id:'danger'|'talk'|'abuse'|'money'|'home', title:{en,vi} } ],
  lines: [ { id, group, name:{en,vi}, num:'111', tel:'111', desc:{en,vi}, hours:{en,vi}, free:true|false|null,
             also:{ zalo?, web?, chat? } | null, source:{org,url,checked} } ] }
```
Must include 111 (national child protection hotline), 113, 114, 115, plus every other line that can be confirmed
as operating in 2025–2026 (gender-based violence / trafficking hotlines, youth and mental-health lines, the
social-security / health-insurance hotline, legal aid hotline). Order by urgency.

## 9. File ownership (edit ONLY your files; ask for anything else in your notes file)

| Agent | Owns |
| --- | --- |
| ENGINE | index.html, js/core.js, js/boot.js, js/components.js, js/icons.js, js/motion.js, js/launch.js, js/views/home.js, js/views/about.js, css/base.css, css/home.css, css/launch.css, css/motion.css, assets/ (except assets/illus*), assets/fonts/, tools/, README.md, LOGO.md, DESIGN.md |
| FIND | js/views/find.js, js/views/program.js, js/match.js, js/views/ask.js, js/search.js, css/find.css, css/program.css, css/ask.css, data/lexicon.js |
| PLAN | js/views/plan.js, css/plan.css, data/timeline.js |
| LEARN | js/views/learn.js, js/views/tools.js, css/learn.css, data/learn.js, data/tools.js, js/illus.js (+ assets/illus if any) |
| MAP | js/views/map.js, css/map.css, data/areas.js, data/geo.js, data/map/** , js/vendor/** |
| GOV | data/sos.js, data/programs-vn-national.js, data/programs-vn-provinces.js |
| NGO | data/programs-vn-ngo.js |

Cross-agent requests and anything you left out: `notes-vn/<AGENT>.md` (create it; the integrator reads all).
Shared helpers you need from ENGINE (e.g. `SM.fmtVND`) — if not there yet, write a local fallback.

## 10. Testing (each agent)

- Serve with `python3 -m http.server <port>` from the repo root (ENGINE 8101, FIND 8102, PLAN 8103, LEARN 8104,
  MAP 8105, GOV/NGO use `node` checks only). Headless Chrome: `/usr/bin/google-chrome --headless=new
  --screenshot=… --window-size=390,844` and 1280×800; or write a small puppeteer-core/CDP script. Check: no console
  errors on your routes, both languages, 320 px and ≥1100 px, no Japanese characters visible
  (`document.body.innerText` has no [぀-ヿ一-鿿]), no text overflow in Vietnamese (it is ~30%
  longer than Japanese; signs/tabs must not clip — Vietnamese words never break mid-word).
- Data agents: `node -e` load your file in a vm with `window={}` and assert schema, unique ids, every text field
  has en+vi, every record has source.url + checked.
- Do not run the whole app's long checks repeatedly; re-run only what failed.

## 11. Done = your notes file ends with a short report: what you changed, counts, known gaps, anything another
agent must do. Keep it under 60 lines.
