/* Bản đồ Rời Tổ (Vietnam edition) — data/areas.js (MAP)
   The 34 province-level units of Vietnam in force since 1 July 2025: 28 provinces (tỉnh) + 6 centrally-run cities
   (thành phố trực thuộc trung ương). There is no district level any more (province → commune/ward), so
   SM.data.areas holds the same 34 entries as SM.data.prefs (no communes).
   Sources:
   - Nghị quyết 202/2025/QH15 của Quốc hội về việc sắp xếp đơn vị hành chính cấp tỉnh (passed 12 June 2025, in force
     the same day; the new units operate from 1 July 2025), Điều 1 — which whole pre-2025 provinces were merged
     into each new unit and its name. Full text:
     https://luatvietnam.vn/hanh-chinh/nghi-quyet-202-2025-qh15-cua-quoc-hoi-ve-viec-sap-xep-don-vi-hanh-chinh-cap-tinh-402728-d1.html
     Cross-checked (2026-12-08) with https://en.wikipedia.org/wiki/Provinces_of_Vietnam (historical provinces table):
     11 units unchanged + 23 formed from 52 old provinces = 63 old provinces.
   - Codes: Quyết định 19/2025/QĐ-TTg (bảng danh mục và mã số các đơn vị hành chính Việt Nam), 2-digit province code;
     every merged unit keeps the code of the province whose name it keeps.
   Fields: code (2 digits, string), name (official, with tỉnh/thành phố), short (everyday name), en (English, no
   diacritics, the form used by the government's English pages), type 'city' | 'province',
   region 'north' | 'central' | 'south' (the app's three groups, SPEC-vn §5), merged = the OTHER pre-2025 provinces
   now inside this unit (for search: "Bình Dương" → TP. Hồ Chí Minh). Huế lists its pre-January-2025 name
   'Thừa Thiên Huế' (became the centrally-run city Huế by Nghị quyết 1314/NQ-UBTVQH15, in force 1 Jan 2025) so the
   old name still finds it. group/pref mirror code (older code reads a.group / a.pref). */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};
  function u(code, type, short, en, region, merged) {
    var name = (type === 'city' ? 'Thành phố ' : 'Tỉnh ') + (short === 'TP. Hồ Chí Minh' ? 'Hồ Chí Minh' : short);
    return { code: code, name: name, short: short, en: en, type: type, region: region, merged: merged || [], group: region, pref: code };
  }
  SM.data.prefs = [
    u('01', 'city', 'Hà Nội', 'Hanoi', 'north'),
    u('04', 'province', 'Cao Bằng', 'Cao Bang', 'north'),
    u('08', 'province', 'Tuyên Quang', 'Tuyen Quang', 'north', ['Hà Giang']),
    u('11', 'province', 'Điện Biên', 'Dien Bien', 'north'),
    u('12', 'province', 'Lai Châu', 'Lai Chau', 'north'),
    u('14', 'province', 'Sơn La', 'Son La', 'north'),
    u('15', 'province', 'Lào Cai', 'Lao Cai', 'north', ['Yên Bái']),
    u('19', 'province', 'Thái Nguyên', 'Thai Nguyen', 'north', ['Bắc Kạn']),
    u('20', 'province', 'Lạng Sơn', 'Lang Son', 'north'),
    u('22', 'province', 'Quảng Ninh', 'Quang Ninh', 'north'),
    u('24', 'province', 'Bắc Ninh', 'Bac Ninh', 'north', ['Bắc Giang']),
    u('25', 'province', 'Phú Thọ', 'Phu Tho', 'north', ['Vĩnh Phúc', 'Hòa Bình']),
    u('31', 'city', 'Hải Phòng', 'Hai Phong', 'north', ['Hải Dương']),
    u('33', 'province', 'Hưng Yên', 'Hung Yen', 'north', ['Thái Bình']),
    u('37', 'province', 'Ninh Bình', 'Ninh Binh', 'north', ['Hà Nam', 'Nam Định']),
    u('38', 'province', 'Thanh Hóa', 'Thanh Hoa', 'central'),
    u('40', 'province', 'Nghệ An', 'Nghe An', 'central'),
    u('42', 'province', 'Hà Tĩnh', 'Ha Tinh', 'central'),
    u('44', 'province', 'Quảng Trị', 'Quang Tri', 'central', ['Quảng Bình']),
    u('46', 'city', 'Huế', 'Hue', 'central', ['Thừa Thiên Huế']),
    u('48', 'city', 'Đà Nẵng', 'Da Nang', 'central', ['Quảng Nam']),
    u('51', 'province', 'Quảng Ngãi', 'Quang Ngai', 'central', ['Kon Tum']),
    u('52', 'province', 'Gia Lai', 'Gia Lai', 'central', ['Bình Định']),
    u('56', 'province', 'Khánh Hòa', 'Khanh Hoa', 'central', ['Ninh Thuận']),
    u('66', 'province', 'Đắk Lắk', 'Dak Lak', 'central', ['Phú Yên']),
    u('68', 'province', 'Lâm Đồng', 'Lam Dong', 'central', ['Đắk Nông', 'Bình Thuận']),
    u('75', 'province', 'Đồng Nai', 'Dong Nai', 'south', ['Bình Phước']),
    u('79', 'city', 'TP. Hồ Chí Minh', 'Ho Chi Minh City', 'south', ['Bình Dương', 'Bà Rịa - Vũng Tàu']),
    u('80', 'province', 'Tây Ninh', 'Tay Ninh', 'south', ['Long An']),
    u('82', 'province', 'Đồng Tháp', 'Dong Thap', 'south', ['Tiền Giang']),
    u('86', 'province', 'Vĩnh Long', 'Vinh Long', 'south', ['Bến Tre', 'Trà Vinh']),
    u('91', 'province', 'An Giang', 'An Giang', 'south', ['Kiên Giang']),
    u('92', 'city', 'Cần Thơ', 'Can Tho', 'south', ['Sóc Trăng', 'Hậu Giang']),
    u('96', 'province', 'Cà Mau', 'Ca Mau', 'south', ['Bạc Liêu'])
  ];
  // the three regions, in display order (Find / Map pickers group by these)
  SM.data.regions = [
    { key: 'north', en: 'North', vi: 'Miền Bắc' },
    { key: 'central', en: 'Central', vi: 'Miền Trung' },
    { key: 'south', en: 'South', vi: 'Miền Nam' }
  ];
  SM.data.areas = SM.data.prefs.slice();
})();
