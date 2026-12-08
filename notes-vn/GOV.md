# GOV — report (checked 2026-12-08)

## What I changed
- `data/sos.js` — new. 9 lines in 3 groups (danger / abuse / money): 113, 115, 114, 112 · 111, 117, CSAGA 024 3333 5599 · 1800 1233 (legal aid), 1900 9068 (social & health insurance). No `talk`/`home` group: no state youth / mental-health line could be confirmed for 2025–26.
- `data/programs-vn-national.js` — Japanese content replaced. 20 national records (`basis:'national'`).
- `data/programs-vn-provinces.js` — 13 province records (`basis:'pref'`): 10 Job Service Centres + 3 State Legal Aid Centres.
- Validator: `/home/user/govbuild/validate.js` (node vm, window={}) → OK: schema, unique `vn-` ids, en+vi everywhere, no Japanese, source.url+checked on every record and SOS line, codes valid. `tools/strings-check.js` reports nothing for these files.

## Key facts (all from pages I opened)
- **Decree 335/2026/NĐ-CP** (21/8/2026, in force 05/10/2026, levels from 01/7/2026) replaces Decree 20/2021 + 76/2024. Standard level **540,000 VND**. Orphan child ≥4: ×1.5 = 810,000; <4: ×2.5. Over 16 and studying: allowance and stay in the centre continue "until the end of the course" (Art. 5.2, 23.2). Facility care ≥ ×4.0. Kinship/foster carer ≥ ×1.5. Urgent protection ≤ 3 months. Source: Công báo PDF.
- 111 now run by **Cục Bà mẹ và Trẻ em, Bộ Y tế**; also the national anti-trafficking line; 24/7, free.
- **117** national domestic-violence line activated 08/9/2026 (Bộ VHTTDL), replaces 1800 1768.
- Tuition: **Decree 238/2025/NĐ-CP** (replaces 81/2021): free at all public schools from 2025–26; 150,000 VND/month learning-cost support for orphans of both parents.
- VBSP student loan: cap 4M VND/month until 31/12/2026 → **8M from 01/01/2027** (QĐ 50/2026/QĐ-TTg); 6.24%/yr since 01/12/2025.
- Legal aid: children under 16 always eligible; amending Law 05/2026/QH16 in force 01/01/2027. Hotline 1800 1233 (Mon–Fri 8–17).

## Provinces covered (13 records, 13 provinces)
Job Service Centre: 12 Lai Châu · 20 Lạng Sơn · 22 Quảng Ninh · 25 Phú Thọ · 37 Ninh Bình · 40 Nghệ An · 44 Quảng Trị · 75 Đồng Nai · 80 Tây Ninh · 92 Cần Thơ.
Legal Aid Centre: 51 Quảng Ngãi · 79 TP.HCM (3 sites) · 91 An Giang.
Coordinates only where Nominatim matched the house number (Nghệ An, Quảng Trị, Cần Thơ); the rest have `lat/lng null` with the address kept.

## Left out (could not confirm post-merger address/activity on a page I could open)
- Most provincial portals (`*.gov.vn`) reset connections from the build machine (geo-block), so most of the 34×3 offices could not be checked.
- Job Service Centre: 01 04 08 11 14 15 19 24 31 33 38 42 46 48 51 52 56 66 68 79 82 86 91 96. Known but unconfirmed: Hà Nội (215 Trung Kính — pre-merger listing), TP.HCM (only pre-merger head office / BHTN office 106/14D Điện Biên Phủ), Đà Nẵng (278 Âu Cơ — pre-merger), Hà Tĩnh (site confirms Sở Nội vụ, no address shown).
- Legal Aid Centre: all except 51 79 91. Đà Nẵng now has "Trung tâm TGPL nhà nước số 1" and "số 2" (renamed 5/9/2025) — no address found.
- Social protection centres for children: none confirmed (names changed in 2025; portals unreachable). Needs a phone/visit round.
- National: social housing, birth-registration extracts, residence registration, vocational-training support for disadvantaged youth — not added (no current primary text opened).
- SOS: Ngày Mai depression hotline 096 306 1414 (site's latest post 2023; no 2025–26 activity found); Peace House / Ngôi nhà Bình yên 1900 969 680 (on cwd.vn, no dated 2025–26 page). → NGO agent may confirm.

## Doubtful — Ryu, please check by phone
1. Decree 335/2026 Art. 5.2 drops the old "max 22" for students, but Decree 238/2025 Art. 15.4 (tuition) still says 16–22. Ask a commune office how the age is applied now.
2. 117: free? Decree 76/2023 says the state bears telecom cost — I set `free:true`; confirm by calling.
3. CSAGA 024 3333 5599: hours and cost not on their site (`hours:null, free:null`).
4. 1900 9068 (BHXH): hours "giờ hành chính" from Tuổi Trẻ (4/2025); costs 1,000 VND/min (VnExpress). Official site unreachable from here.
5. Thẻ căn cước: Circular 73/2024 lists only renewal/re-issue fees; first-issue fee left unstated.
6. Lai Châu JSC address still says "P. Quyết Thắng, TP. Lai Châu" (pre-merger names).
7. Quảng Ngãi / TP.HCM legal aid centres: no office phone found (Quảng Ngãi page lists only staff mobiles).
8. Student-loan Decision 50/2026 and 117 launch are from news reports of the official text (CafeF, Hà Tĩnh portal; Báo Pháp luật), not the gazette.
9. VNeID level 2 procedure: described from a LuatVietnam page citing the older decree.

## For other agents
- MAP: the official sites call **Quảng Ninh** and **Đồng Nai** "thành phố" in 2026 (Sở Nội vụ thành phố Quảng Ninh / Thành phố Đồng Nai) — check `type`/`name` in `data/areas.js`.
- ENGINE: SOS uses groups `danger`, `abuse`, `money` only; lines have `also.web` where known.
- NGO: CSAGA is in `sos.js`; avoid a duplicate hotline record or link to `vn-csaga`.
