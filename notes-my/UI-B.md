# UI-B — report (2026-12-10)

## What I changed (only my files, SPEC-my §8; nothing committed)
- All `vi` members in my 9 JS files → plain Malay `ms` ("kamu", glossary words); ~800 strings. English about Vietnam
  rewritten (grades → Form 1–5, provinces → states, Zalo → WhatsApp, VND → RM, 111/113/115 → 15999/999/112).
- `js/match.js` — stage/path/care labels and why-lines for Malaysia (Tingkatan 1–2 / 3 / 4 / 5 (SPM), keluar dari
  jagaan, rumah kanak-kanak JKM / pusat jagaan NGO atau agama / keluarga angkat). Vietnamese đ-folding removed.
  New `audience:'boys'` why-line. Curated urgent ids emptied (records flag `urgent` / `urgentJr`; rule fallback).
- `js/views/find.js` — six questions with Malaysian stages/paths (KV, TVET, Form 6, matrikulasi). Q3: 16 units in
  5 region groups (SM.data.regions), English name under a button when it differs (Pulau Pinang · Penang). Type-ahead
  finds names + `merged` (whole short form KL/NS/JB, or a prefix ≥3 letters: "malac" → Melaka; "kl" no longer
  hits Klang). Child line = Talian Kasih 15999 from data/sos.js (bare number fallback). Free numbers: 1-800, 999,
  112, 15999. Chat rows/links use `contact.whatsapp`.
- `js/views/program.js` — ms/en; WhatsApp link ("Mesej di WhatsApp"); RM amount typesetting (RM before number,
  juta/ribu/%/kali after); hours parser reads "24 jam"; show-staff card is always in Malay ("Selamat sejahtera,
  encik / puan …"); `lang="ms"` on Malay-only fields.
- `js/views/ask.js` — crisis block: suicide/self-harm → 999 first, then the `talk` lines (Befrienders); violence /
  abuse / nowhere for under-18s → Talian Kasih 15999 first; urgent cards 999 + 112. Crisis queries never in the URL.
- `js/search.js` — Malay stop words incl. chat forms (sy, nak, tak, x, je, kat …), `-nya` stemming, state aliases
  (JB, PJ, KK, Kuching, Ipoh …), category/kind words in Malay. API unchanged.
- `data/lexicon.js` — rewritten: 33 topics (Malay + English + Manglish: duit, takde rumah, kena pukul, PTPTN, IC,
  EPF/KWSP, SOCSO, along, BNPL, keldai akaun …), 8 crisis kinds with `not` exceptions (penat nak mati, pukul
  berapa), 8 + 8 starter chips, 3 tools. p / l / k ids left empty (see gaps).
- `js/views/learn.js`, `js/views/tools.js` — ms/en; money as RM (prefix, comma grouping, sen kept for hourly wage);
  RM slider ranges; take-home rows read EPF (KWSP) / SOCSO (PERKESO) / EIS (SIP) / PCB; minimum wage is
  data-driven (one national rate → no region picker); check tool: 999, Talian Kasih, legal/labour records.
- `js/illus.js` — 56 alts {ms, en}; `learn-cover-<id>` for any new lesson id borrows a fitting cover (keywords in
  the id, then lesson.cat) and registers it on first use, so home/learn/program/tools all get art. No emoji.
- CSS: learn.css (RM prefix spacing, in/out label column fits "Keluar" at 320), ask.css comment.

## Tests (headless Chrome, :8202, scripts in /tmp/uib, test-only fixtures for programs + sos injected by network)
- ms + en × 390 / 320 / 1280: #/find, q/1–6, results, cat/housing, 3 program pages, #/ask (+ query), #/learn,
  a lesson, #/tools, money, check, script. 0 page/console errors, 0 overflow, no Vietnamese/Japanese from my files
  (only remaining Vietnamese is CONTENT's old data/tools.js scripts).
- Flow Q1→Q3 with type-ahead (penang, kl, malacca, ns, sabah, xyz); Ask: nak bunuh diri / i want to die → 999 +
  Befrienders first; kena pukul / takde rumah → Talian Kasih first; duit, PTPTN, IC, EPF, scholarship, can't pay rent.

## Wiring (done at the end against programs-my-national / -ngo, sos.js, learn.js, tools.js)
- lexicon: 30 topics → national + NGO ids and all 20 lesson ids; crisisIds: abuse/sexual/violence → WAO, P.S. The
  Children, JKM; nowhere → Yayasan Chow Kit, JKM, WAO; suicide/distress → Befrienders, MIASA, MMHA.
- match urgent ids → Yayasan Chow Kit, JKM protection (child-only for adults), WAO; tools IDS → JBG, gaji minimum, STR Bujang,
  Bantuan Am, PTPTN, klinik, Skim Perubatan MADANI (name-based fallback if ids vanish).
- Suicide words: 999, then one Befrienders line (first in sos.js), then MIASA, HEAL. All 20 lessons get a cover.
- Retested with the real data (ms + en, 390/320/1280): 0 errors, 0 overflow, no Vietnamese/Japanese in my routes.
  Fixed on the way: money tool preset buttons overflowed at 320 (long Malay labels → select); RM inputs now read
  "1,700.50"; takehome shows sen (SOCSO RM8.50).

## Gaps / for others
- Not wired: timeline task keys (`k`, timeline.js not yet Malaysian); state JBG/JKM offices (found by text/area).
  Unknown ids are skipped; search still finds them by category / text. Add ids to data/lexicon.js when they land.
- CONTENT: data/tools.js scripts are still the Vietnamese ones (visible on #/tools/script) — need Malay scripts.
- GOV: a youth shelter / `home` group line would let "takde rumah" show a bed line before Talian Kasih.
- UI-A: tools/strings-check.js still checks `vi`; index.html still loads programs-vn-*.js (integrator swaps).
- "pukul berapa" / "penat nak mati" no longer trigger crisis, but "did you mean" may still offer an odd topic.
- Glossary flag: "Tugasan" for To-do reads like "homework/assignment"; "Senarai tugas" may be clearer.
