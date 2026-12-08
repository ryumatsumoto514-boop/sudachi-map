# CRITIC — Vietnam edition review (2026-12-08)

Method: I read SPEC-vn and all notes, opened about 20 source pages (curl + pdftotext), and ran headless Chrome
(puppeteer-core, :8120) at 390×844 and 1280×800, in vi and en. I walked: the opening, 3 personas through Q1–Q6 →
results, program pages, the map (#/map/48), the roadmap on first visit, a lesson, the money tool, Ask with "mình muốn chết",
the SOS sheet, quick exit (it goes to Google "thời tiết") and the attribute/Japanese scans. `node tools/strings-check.js`: clean (0 in every error section).
Nothing is committed.

## Fixed (≈50 items)
Content / consistency
- timeline.js still used **Decree 20/2021** ("care until 16, max 22", "monthly support up to 24 months", "handover record").
  It is now rewritten to **Decree 335/2026**, Art. 5.2 / 23.2 / 26 (I checked these in the Công báo PDF): stay or keep the
  allowance until you finish studying, with no 22 cap; if you stop studying, the old commune must take you in and help
  with work; the head of the centre signs a decision ending care. The `d20` source is replaced by the `d335` Công báo source.
- timeline.js linked 8 program ids that do not exist (`vn-tro-giup-xa-hoi, vn-can-cuoc, vn-vneid, vn-bhyt, vn-mien-hoc-phi,
  vn-vbsp-hssv, vn-cu-tru, vn-trich-luc-khai-sinh`). They now point to the real GOV ids, chosen per task (junior vs leaving,
  university vs grade 9). Tasks with no matching record get `[]`. "Hỗ trợ liên quan (n)" now appears on the road.
- sos.js: added **Hagar 1800 8284** (24/7, toll-free, abuse group), confirmed on hagarinternational.org. Validator OK (10 lines).
- SOS Village record: added what to do if your village was handed over under QĐ 735 (it is now run by the province: ask
  whether the state-centre rules apply). Youth house renamed "(cho bạn nam từ 14 tuổi) / (boys from 14)": it was the top
  result for persona (a), a girl.
- KOTO: "tỉnh Bắc Ninh" → "Bắc Ninh". Bắc Ninh and Quảng Ninh became centrally run cities (I checked lsvn.vn, NQ 24/8/2026);
  no other text says "tỉnh" for Bắc Ninh / Quảng Ninh / Đồng Nai.
- Learn deposit step (Civil Code Art. 328): the vi and en rewording now match the article.
UI bugs
- Money tool vi showed "+3,352,000 ₫": motion.js formatted with `ja-JP`. It now uses `vi-VN` (3.352.000), and parseNum reads vi dots and commas.
- Ask with suicide/self-harm words showed 113 / 115 / **114 (fire)**. It now shows 115 then 113 (ask.js).
- Japanese punctuation was still visible: `・` (home.css), `＋ －` (plan.css) and `／` separators (components.js, learn.js) are now ASCII.
  `：` in the Save aria-label is now ": ".
- Program page "1 items" / "1 questions": singular keys added.
Wording (vi unless noted)
- "Hợp nhất" (it means *merge*) → "Phù hợp nhất" (sort, results sub, top-3 sub). Results sub now says the office decides.
- "Kịch bản" (film script) → "Mẫu câu" in 10 places in tools.js. "Câu mở đầu", "Mẫu câu cho hỗ trợ này". The check count "Đúng {n}" → "Đã chọn {n}".
- Program page: "Ai được dùng" → "Dành cho ai"; "Hỏi thế nào" → "Nên hỏi gì"; "Giờ nhận" → "Giờ làm việc"; "Soạn sẵn lời nói".
- Find: "Chỉ loại không phải trả" → "Chỉ hỗ trợ không phải trả lại"; sort label; "lọc ra cái hợp" → "những hỗ trợ hợp";
  111 crisis line; "thứ bạn cần" → "điều bạn cần". Chips "Căn cước công dân" → "Thẻ căn cước" (Luật Căn cước 2023 name).
- Plan: "Bây giờ bạn đang thế nào?" → "…ở giai đoạn nào?"; "(sẽ) sống"; 4 due-date phrases put in natural order
  ("({n} ngày trước ngày rời tổ)"); 4 "nó" sentences; station "Nghĩ|chặng tới" → "Chặng|tiếp theo".
- Map: "Cả" (half a word) → "Cả nước"; heading "…nhờ giúp đỡ". Learn h1 en "Money basics" → "Money and papers: the basics" (matches vi).

## Left for Ryu (with reasons)
- **No listening / mental-health line** for adults (`talk` group is empty), so for 18+ suicide words the app shows only 115 / 113.
  Ngày Mai (096 306 1414) had no 2025–26 activity. A phone check could add it.
- The youth house still ranks #1 for a grade-9 girl in an SOS village. The questions never ask gender, so this needs a FIND
  decision (an `audience:'boys'` rule, or demote it).
- The roadmap asks "where are you now" again even after Find answered it. This is a PLAN design choice; I did not change it.
- Desktop station names wrap to 3–4 lines at 1280 (13 stations). Words do not split. It is readable but tight.
- Map: the cluster badge can cover a city label ("Da Nan|g") at z≈9. This is cosmetic.
- 8 ex-SOS villages (Hà Nội, Huế, Vinh…) have no record of their own as provincial facilities. No source names them after the handover.
- Source pages I could not reach today: bluedragon.org (timeout), koto.com.au (503). Their records are left as they were.
- 117 "free": the baophapluat launch article does not say whether calls are free. `free:true` is kept from GOV's reading of Decree 76/2023.

## Ryu: please check these by phone
1. 117: is the call free, and does it really run 24/7?
2. A commune office: since Decree 335/2026, is the allowance and the stay for students still capped at 22? (Decree 238/2025
   Art. 15.4 still says 16–22 for the university tuition exemption.)
3. Ngôi nhà Bình Yên 1900 969 680: cwd.vn says office hours 8–17, but Tiền Phong (5/2026) says 24/7. Which is right?
4. CSAGA 024 3333 5599: hours, and whether the call itself costs money.
5. 1900 9068 (BHXH): hours, and is it 1,000 VND/min?
6. Hagar 1800 8284: answered 24/7 in Vietnamese? Pacific Links +84 988 488 000 (not visible in the page text I fetched).
7. VBSP (any district branch): is the student-loan cap 4M until 31/12/2026 and 8M from 1/1/2027 (QĐ 50/2026)?
8. First-issue fee for the thẻ căn cước at 14 (Circular 73/2024 lists only renewal / re-issue fees).
9. A handed-over ex-SOS village (e.g. Hà Nội): which rules now apply to the young people living there?
10. Lai Châu job centre address (still uses pre-merger names); Quảng Ngãi / TP.HCM legal aid desk numbers.

## Facts I verified against the source page today
Decree 335/2026: 540,000 × 1.5 = 810,000 VND, × 2.5 under 4, centre ≥ × 4.0, Art. 5.2 / 23.2 / 26, levels from 1/7/2026.
111: 24/7, free, anti-trafficking line (tongdai111.vn). 1800 1233: free, Mon–Fri 8–17 (lsvn). 117: launched 8/9/2026, replaces 1800 1768.
QĐ 50/2026: 8M/month from 1/1/2027, previously 4M (hatinh.gov.vn, cafef). Decree 238/2025: 150,000 VND/month, 16–22.
BHYT for students: state pays at least 50% (luatvietnam). CCCD is required from 14 (sggp).
SOS national office +84 24 3764 4019. Maison Chance 028 6265 9566. CSAGA 024 3333 5599. Hagar 1800 8284.
