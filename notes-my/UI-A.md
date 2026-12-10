# UI-A — Malaysia edition report (shell, home, about, plan, brand, tools)

## Changed (only UI-A files)
- **i18n**: every table in core.js, boot.js, components.js, views/home.js, views/about.js, views/plan.js is `{en, ms}`;
  no `vi` member left (~830 strings). Glossary words used as given. English that was about Vietnam rewritten
  (states/federal, Form 1–5, 999/112/15999, WhatsApp instead of Zalo, acts instead of decrees).
- **core.js**: `SM.fmtRM(n,{short})` → RM1,700 · RM1,700.50 · RM1.7k (both languages); `SM.fmtVND` = alias only
  (UI-B still calls it in tools.js / learn.js — switch, then the integrator can delete it). `SM.fmtDate` 8 Dis 2026 /
  8 Dec 2026, `SM.MONTHS`. `SM.updated` 2026-12-10. Body `lang-ms`, `<html lang="ms">`, `html.lx-ms`.
- **components.js**: SM.CATS words Rumah · Wang · Pendidikan · Kerja · Dokumen · Berbual (letters R W P K D B);
  long words shrink inside the sign (`--len`, base.css). Amount emphasis/normalising understands RM (ranges, k/m/juta,
  %), months text in Malay, 1-800 = free, "24 jam" = 24h tag, `contact.whatsapp` (or `line`) → "Mesej di WhatsApp".
- **Shell**: BM|EN toggle (header + settings), quick exit → google.com/search?q=cuaca (index.html head gate + boot,
  tested). Static app bar in index.html copied from boot's Malay output. Below 520 px the Malay bar shows the nest
  box alone (Keluar cepat + Kecemasan + BM|EN leave no room for the word); English keeps the word down to 360 px.
- **SOS sheet + home "Nak bercakap sekarang?"** render from `SM.data.sos` (contract unchanged; `also.whatsapp|chat|web`
  links). Empty or missing data → the sheet says "call 999 / 112 / Talian Kasih 15999"; home hides the list (tested).
  Keys `sos.999`, `sos.112`, `sos.15999` replace `sos.111/113/114/115`. `#sos-static` + `<noscript>`: 999, 112, 15999.
- **index.html**: title, description, og, app names, no-JS + failed-start text, lang classes, only the latin font
  slice preloaded (Malay needs no Vietnamese slice). CSP unchanged. Data script tags untouched (integrator).
- **Brand**: lockup ms "Keluar Sarang" (13.6/17.6, like the English; W 128.364) and en "Leaving the Nest"; opening
  stations = the six Malay / English words, name in the current language. New `tools/brand-launch.js` writes BR into
  icons.js and regenerates the #launch markup (letter/station timings computed from the train keyframes) +
  --lx-S/--lx-ref + the static bar lockup. assets/brand SVG + PNG regenerated (brand-png.js now also runs on
  puppeteer-core). LOGO.md / README.md / DESIGN.md updated.
- **Home**: tagline, "Cari bantuan yang memang untuk kamu, / kemudian buat satu demi satu.", colophon "Edisi Malaysia",
  Economix JP, checked 10 Dis 2026, "{n} bantuan · {h} talian" counted from data, no ads, nothing typed is sent,
  independent guide. **About**: operator, listing rules, sources, privacy, coverage (from `SM.data.prefs`), colophon.
- **Plan** (js/views/plan.js, css/plan.css): all strings ms/en; dates "Dis 2026", "31 Dis 2026 (Kha)".
  Anchors (checked: KPM 2026 calendar via Malay Mail 28 Oct 2025 — school year returns to January: Group A 11 Jan,
  Group B 12 Jan – 31 Dec 2026; SPM 2026 written papers 23 Nov–17 Dec per KPM/RTM):
  - unknown **Leaving day = 31 December** (end of the school year, just after SPM; care under the Child Act ends at
    18, which for most falls in or just after the SPM year). Stage-aware: hs3 (Form 5) this year, hs12 (Form 4) +1,
    left0 last 31 Dec, left1 the one before. Quick picks = 31 Dis of this/next year.
  - junior track: **Form 4 starts 12 January** (Group B; 11 Jan in Kedah/Kelantan/Terengganu — "check with school").
    School year = calendar year: Form 3 = Y-1, Form 4 = Y; Forms 1–2 = Jan Y-3 … Dec Y-2.
  - `who` keys kept; labels: city → "Pejabat kerajaan (JPN, JKM)", police → "Balai polis". ICS PRODID //MS.
  - fixed a 320 px overflow in the saved/suggested list (grid column `minmax(0,1fr)`).
- **tools/strings-check.js**: no-ms / no-en, leftover `vi`, Vietnamese/Japanese in en/ms (error), ms that reads English
  or equals en, plus a scan of all string literals in js/, data/*.js, index.html. build.py verified (SM_DIST=/tmp/…).

## Tested (headless Chrome, port 8201)
Home, SOS (with VN data, empty and missing sos), settings, about, ?lx=1 opening (frames 0.7–3.5 s), #/plan first visit
→ leaving and junior roads, .ics, talk sheet + PNG (1080×1293), BM↔EN toggle, quick exit; ms + en; 320/390/1280.
No console errors/warnings, no Vietnamese/Japanese in body text on my routes, no horizontal overflow.

## strings-check now
0 errors in UI-A files. Others: `find.whyNote`, `find.chat.chatTag` (ms = en), `sc.asks` (en text is Malay) — UI-B.
"source" section: Vietnamese left only in data files still being replaced (learn, programs-vn-*, sos, timeline, tools)
and a few literals in ask.js, find.js, learn.js, map.js, tools.js (UI-B / MAP).

## For other agents
- **CONTENT (timeline.js)**: contract unchanged except the junior calendar: `months` are months of that grade's
  calendar year (Form 3 = the year before Form 4; 'hs1' = the Form 4 year); a run that passes December (e.g.
  [11,12,1]) continues into the next year. Please update the header comment (it still describes Sept→May).
  `who`: staff · teacher · school · city (= JPN / JKM / government counter) · police · bank · self · org.
- **GOV (sos.js)**: groups `danger` (big red cards) / talk / abuse / home / money as before; use `also.whatsapp` for
  WhatsApp links (https only). Home's talk block takes talk → abuse → home → money, max 5.
- **UI-B**: move `SM.fmtVND` calls to `SM.fmtRM`. **Integrator**: delete `SM.fmtVND` once UI-B has switched. Glossary doubt: "Tugasan" for To-do reads like
  "assignment/homework"; "Senarai tugas" is an alternative if Ryu wants it softer.
