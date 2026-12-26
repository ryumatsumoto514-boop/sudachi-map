/* 巣立ちマップ v11 — data/programs-housing-tokyo.js
 * 東京の「住まいの窓口」。施設を出て部屋をさがす人が、自分の区市の窓口と、受け入れてくれる団体まで分かるようにする。
 *  (1) 区市の部屋さがしの相談窓口（居住支援協議会の相談窓口。中央区は住宅相談）… 1区市1件
 *  (2) 東京都の居住費支援（施設を出た人の家賃）
 *  (3) 居住支援法人 … 対象者に「児童養護施設退所者」を挙げている法人だけ（SM.data.hojin と一覧の1件）
 * 2026-12-26 に、東京都の公式一覧（下の LEAF25 / LEAF26 / LIST）と各区市の公式ページを読んで確認しました。
 * 電話は新しいほうの資料（区市のページ、2026年6月末時点の一覧）を使っています。
 * わからない項目は null（推測で埋めていません）。座標は 国土地理院 住所検索API で庁舎の住所から求めました。
 *
 * 追加フィールド:
 *   desk     'sumai' … この区市の住まいの窓口（js/views/guide.js が見つけるための印）
 *   deskOpen true  … 公式の対象に「収入が少ない人」か、住まいに困る人すべてが入っている
 *            false … 公式の対象が高齢者・障害者・ひとり親など。若い単身者は断られることがある（先に別の窓口を出す）
 *   SM.data.hojin = [{ name, en, areas:['13120'|'23ku'|'13'], phone, does }]
 *     does は東京都の資料のサービス記号（A 相談 B 物件紹介 C 内覧・契約の同行 D 支援プラン E 緊急連絡先 F 家賃の保証
 *     G 借り上げ H 一時入居 I 引っ越し J 安否確認 K 訪問 L 生活支援 M お金の管理 N 近所づきあい O トラブル P 就労
 *     Q 死後事務 R 残置物 S 葬儀）。資料で確認できていないものは空。
 *     care: 施設などを出た人の支援が専門の団体（Masterpiece は板橋区のケアリーバー支援の委託先）。
 *     載せていない法人: せたがや福祉サポートセンター（入居後の見守りだけなので）。 */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};
  var C = '2026-12-26', V = 'Economix JP';
  var LEAVERS = ['hs3', 'left0', 'left1', 'nohs'];
  var LEAF25 = { org: '東京都居住支援協議会（居住支援協議会・居住支援法人の紹介 2025年10月）', url: 'https://www.juutakuseisaku.metro.tokyo.lg.jp/documents/d/juutakuseisaku/R7pamphlet2' };
  var LEAF26 = { org: '東京都住宅政策本部（居住支援法人の一覧 2026年6月末時点）', url: 'https://www.juutakuseisaku.metro.tokyo.lg.jp/documents/d/juutakuseisaku/youhairyoshamukeleaflet_20260918' };
  var LIST = { org: '東京都住宅政策本部（区市町村の居住支援協議会）', url: 'https://www.juutakuseisaku.metro.tokyo.lg.jp/safety_net/ha_council/kyougikai' };

  /* ---- (1) 区市の住まいの窓口 ---- */
  function sumai(o) {
    var ask = o.open ? [
      '施設（里親家庭）を出て、ひとりで部屋をさがしています。相談できますか？',
      '「児童養護施設を出た人」は、東京都の計画で部屋さがしの支援の対象（住宅確保要配慮者）です。使える支援はありますか？',
      '保証人がいません。保証会社の費用などの助成はありますか？'
    ] : [
      '施設（里親家庭）を出て、ひとりで部屋をさがしています。私も相談できますか？',
      '「児童養護施設を出た人」は、東京都の計画で部屋さがしの支援の対象（住宅確保要配慮者）です。',
      'この窓口で難しいときは、どこに相談すればいいか教えてもらえますか？'
    ];
    return {
      id: o.slug + '-sumai-madoguchi',
      name: { ja: o.desk.indexOf(o.city) === 0 ? o.desk : o.city + ' ' + o.desk, en: o.en + ' City housing desk' },
      hook: { ja: o.city + 'で部屋をさがしたい。どこに聞けばいい？', en: 'I want to find a room in ' + o.en },
      summary: {
        ja: o.city + 'の、部屋さがしの相談窓口です。' + (o.open ? '不動産店や支援団体につないでくれます。' : '公式の対象は決まった人だけなので、使えるかを先に電話で聞きましょう。'),
        en: 'The desk in ' + o.en + ' for help finding a room.' + (o.open ? ' It connects you to agents and support groups.' : ' Its official target group is narrow, so call first to ask whether you can use it.')
      },
      cat: ['housing'],
      kind: 'service', basis: 'local', right: false,
      amount: { ja: '相談は無料', en: 'Free' }, repay: null,
      who: { ja: o.who + '。' },
      how: { ja: 'まず電話で「部屋さがしの相談をしたい」と伝えます。' },
      where: { ja: o.place },
      docs: [],
      ask: ask,
      caution: (o.open && !o.note) ? null : { ja: (o.open ? '' : '公式の対象に、ひとり暮らしの若い人ははっきり書かれていません。断られたら、生活の相談窓口か、施設を出た人を受け入れる団体に相談しましょう。') + o.note },
      supporter: { ja: '居住支援協議会の相談窓口（中央区は住宅課の住宅相談）。東京都の供給促進計画では「児童養護施設退所者」も住宅確保要配慮者にふくまれます。' + (o.open ? '' : 'ただしこの窓口の公式の対象には明記がないため、事前の電話確認をおすすめします。') },
      effort: 'low',
      for: { stages: LEAVERS, paths: [], care: [], careOnly: false, age: null, areas: [o.code] },
      deadline: { ja: 'いつでも相談できます', en: 'Anytime', leaveMonths: null, months: null, always: true },
      contact: { phone: o.phone, phoneLabel: o.desk, line: null, chat: null, web: o.url, hours: o.hours ? { ja: o.hours } : null },
      locations: o.addr ? [{ name: o.place + '（' + o.desk + '）', area: o.code, addr: o.addr, lat: o.lat, lng: o.lng, phone: o.phone, hours: o.hours || '', note: '' }] : [],
      source: o.url ? { org: o.city, url: o.url, checked: C } : { org: LEAF25.org, url: LEAF25.url, checked: C },
      sources2: o.url ? [LEAF25] : [LIST],
      eligibleBy: 'residence', desk: 'sumai', deskOpen: !!o.open,
      verifiedBy: V
    };
  }
  SM.data.programs = (SM.data.programs || []).concat([
    sumai({"code": "13101", "slug": "chiyoda", "city": "千代田区", "en": "Chiyoda", "desk": "福祉総務課（住み替え相談）", "phone": "03-5211-4210", "hours": "平日 8時30分〜17時", "who": "千代田区に住んでいて、住まいさがしに困っている高齢者など", "open": false, "place": "千代田区役所", "url": "https://www.city.chiyoda.lg.jp/koho/kenko/shisaku/kyojushien.html", "note": "", "addr": "東京都千代田区九段南1-2-1", "lat": 35.693947, "lng": 139.75354}),
    sumai({"code": "13102", "slug": "chuo", "city": "中央区", "en": "Chuo", "desk": "住宅課（住宅相談）", "phone": "03-3546-5466", "hours": "相談は毎月第1月曜 13時〜16時（予約制）", "who": "民間の部屋への住み替えを考えている人（一般世帯）", "open": true, "place": "中央区役所 本庁舎5階", "url": "https://www.city.chuo.lg.jp/a0042/kurashi/sumai/kyojuushien/zyutakusoudankyuusi.html", "note": "不動産の相談員が聞いてくれる日は月に1回です。先に電話で予約します。", "addr": "東京都中央区築地1-1-1", "lat": 35.670841, "lng": 139.771927}),
    sumai({"code": "13103", "slug": "minato", "city": "港区", "en": "Minato", "desk": "住宅課 住宅支援係", "phone": "03-6403-1150", "hours": "平日 8時30分〜17時", "who": "港区に住む高齢者・障害者・ひとり親・生活保護を受けている世帯", "open": false, "place": "港区役所 分庁舎", "url": "https://www.city.minato.tokyo.jp/jutakukanri/minkan.html", "note": "2026年12月21日に、窓口が分庁舎（新橋6丁目）へ移りました。", "addr": "東京都港区新橋6-1-1", "lat": 35.662621, "lng": 139.752594}),
    sumai({"code": "13104", "slug": "shinjuku", "city": "新宿区", "en": "Shinjuku", "desk": "住宅課", "phone": "03-5273-3567", "hours": "平日 8時30分〜17時", "who": "住まいさがしに困っている人（収入が少ない人・高齢者・障害者・ひとり親など）", "open": true, "place": "新宿区役所 住宅課", "url": "https://www.city.shinjuku.lg.jp/seikatsu/jutaku01_000001_00002.html", "note": "不動産の相談員がいる住宅相談は、第1〜第4 木・金曜の13時〜16時（予約制）です。", "addr": "東京都新宿区歌舞伎町1-4-1", "lat": 35.693535, "lng": 139.703476}),
    sumai({"code": "13105", "slug": "bunkyo", "city": "文京区", "en": "Bunkyo", "desk": "福祉住宅サービス", "phone": "03-5803-1238", "hours": null, "who": "文京区の部屋さがしに困っている高齢者・障害者・ひとり親世帯", "open": false, "place": "文京シビックセンター11階北側", "url": "https://www.city.bunkyo.lg.jp/b016/p000745.html", "note": "区内に住む人なら使える「住み替え相談会」もあります。次は2027年2月2日（火）13時〜16時、予約制・無料です。", "addr": "東京都文京区春日1-16-21", "lat": 35.708336, "lng": 139.752411}),
    sumai({"code": "13106", "slug": "taito", "city": "台東区", "en": "Taito", "desk": "住宅課 居住支援・空き家相談担当", "phone": "03-5246-1468", "hours": "平日 8時30分〜17時", "who": "台東区に住む高齢者・障害者・ひとり親世帯", "open": false, "place": "台東区役所5階10番", "url": "https://www.city.taito.lg.jp/kenchiku/jutaku/sumai/kyozyuusienkyougikai.html", "note": "", "addr": "東京都台東区東上野4-5-6", "lat": 35.712452, "lng": 139.77977}),
    sumai({"code": "13107", "slug": "sumida", "city": "墨田区", "en": "Sumida", "desk": "住宅課 居住支援担当", "phone": "03-5608-2816", "hours": "平日 8時30分〜17時", "who": "住まいさがしに困っている人（住宅確保要配慮者のすべて）", "open": true, "place": "墨田区役所9階", "url": "https://www.city.sumida.lg.jp/kurashi/zyuutaku/sumaisoudan/kyougikai/index.html", "note": "", "addr": "東京都墨田区吾妻橋1-23-20", "lat": 35.710602, "lng": 139.801895}),
    sumai({"code": "13108", "slug": "koto", "city": "江東区", "en": "Koto", "desk": "住宅課 住宅指導係", "phone": "03-3647-9473", "hours": "相談は毎週火曜 13時〜15時15分", "who": "高齢者・障害者・ひとり親世帯", "open": false, "place": "江東区役所5階1番", "url": "https://www.city.koto.lg.jp/391102/kurashi/sumai/65177.html", "note": "", "addr": "東京都江東区東陽4-11-28", "lat": 35.672993, "lng": 139.81636}),
    sumai({"code": "13109", "slug": "shinagawa", "city": "品川区", "en": "Shinagawa", "desk": "住宅課 居住支援係", "phone": "03-5742-6777", "hours": null, "who": "部屋さがしに困っている高齢者・障害者・ひとり親・収入が少ない人など", "open": true, "place": "品川区役所", "url": "https://www.city.shinagawa.tokyo.jp/kurashi/sumai/1004314/1004302.html", "note": "収入が少ない人の相談は「暮らし・しごと応援センター」（03-5742-9117）が受けます。区に2年以上住んでいることが条件の支援もあります。", "addr": "東京都品川区広町2-1-36", "lat": 35.608822, "lng": 139.729767}),
    sumai({"code": "13110", "slug": "meguro", "city": "目黒区", "en": "Meguro", "desk": "福祉のコンシェルジュ（住まいの相談）", "phone": "03-5722-7237", "hours": "平日 8時30分〜17時", "who": "目黒区に住んでいて、住まいのことで特に手助けがいる人", "open": true, "place": "目黒区役所 本館2階", "url": "https://www.city.meguro.tokyo.jp/fukushisougou/kurashi/sumai/kyojyushienkyougikai.html", "note": "オンラインでも相談できます。", "addr": "東京都目黒区上目黒2-19-15", "lat": 35.640465, "lng": 139.6987}),
    sumai({"code": "13111", "slug": "ota", "city": "大田区", "en": "Ota", "desk": "住宅・空家相談窓口", "phone": "03-5744-1343", "hours": "平日 8時30分〜17時", "who": "大田区に1年以上住んでいて、部屋さがしに困っている人（収入が少ない人など）", "open": true, "place": "大田区役所7階", "url": "https://www.city.ota.tokyo.jp/seikatsu/sumaimachinami/sumai/kyoju_sien/kyojuushienkyougikai.html", "note": "区に住んで1年にならないときは、電話でそう伝えて、ほかの相談先を聞きましょう。", "addr": "東京都大田区蒲田5-13-14", "lat": 35.561337, "lng": 139.716293}),
    sumai({"code": "13112", "slug": "setagaya", "city": "世田谷区", "en": "Setagaya", "desk": "住まいサポートセンター", "phone": "03-5432-2499", "hours": "平日 8時30分〜17時15分", "who": "世田谷区に住む高齢者・障害者・ひとり親世帯など", "open": false, "place": "世田谷区役所 居住支援課", "url": "https://www.city.setagaya.lg.jp/03665/3766.html", "note": "", "addr": "東京都世田谷区世田谷4-21-27", "lat": 35.646297, "lng": 139.653458}),
    sumai({"code": "13113", "slug": "shibuya", "city": "渋谷区", "en": "Shibuya", "desk": "住宅政策課 居住支援係", "phone": "03-3463-1848", "hours": null, "who": "渋谷区に住んでいて、部屋さがしに困っている人（収入が少ない人など）", "open": true, "place": "渋谷区役所", "url": "https://www.city.shibuya.tokyo.jp/kurashi/jutaku/yushi/kyojyu_shien_kyogikai.html", "note": "", "addr": "東京都渋谷区宇田川町1-1", "lat": 35.663475, "lng": 139.697189}),
    sumai({"code": "13114", "slug": "nakano", "city": "中野区", "en": "Nakano", "desk": "住宅課", "phone": "03-3228-5564", "hours": null, "who": "部屋さがしに困っている人（収入が少ない人など）", "open": true, "place": "中野区役所", "url": "https://www.nakano-kyojushien.jp/", "note": "", "addr": "東京都中野区中野4-11-19", "lat": 35.709118, "lng": 139.662613}),
    sumai({"code": "13115", "slug": "suginami", "city": "杉並区", "en": "Suginami", "desk": "住宅課 管理係", "phone": "03-5307-0661", "hours": "平日 8時30分〜17時", "who": "杉並区に住む高齢者・障害者・ひとり親世帯など、決まった人", "open": false, "place": "杉並区役所 西棟5階", "url": "https://www.city.suginami.tokyo.jp/s093/1838.html", "note": "", "addr": "東京都杉並区阿佐谷南1-15-1", "lat": 35.699203, "lng": 139.636505}),
    sumai({"code": "13116", "slug": "toshima", "city": "豊島区", "en": "Toshima", "desk": "くらし・居住支援課 居住支援グループ", "phone": "03-3981-2683", "hours": "平日 8時30分〜17時15分", "who": "豊島区に住んでいて、住まいに困っている人（収入が少ない人など）", "open": true, "place": "豊島区役所4階", "url": "https://kyoju-shien-toshima.com/", "note": "", "addr": "東京都豊島区南池袋2-45-1", "lat": 35.725372, "lng": 139.717087}),
    sumai({"code": "13117", "slug": "kita", "city": "北区", "en": "Kita", "desk": "住宅課 住宅支援係", "phone": "03-3908-9203", "hours": "平日 8時30分〜17時", "who": "住まいさがしに困っている人（収入が少ない人など）", "open": true, "place": "北区役所 第二庁舎3階10番", "url": "https://www.city.kita.lg.jp/living/housing/1009223/1009455/1009459.html", "note": "", "addr": "東京都北区王子本町1-2-11", "lat": 35.752769, "lng": 139.735092}),
    sumai({"code": "13118", "slug": "arakawa", "city": "荒川区", "en": "Arakawa", "desk": "住まい街づくり課 住宅係", "phone": "03-3802-3111", "hours": null, "who": "住まいさがしに困っている人（収入が少ない人など）", "open": true, "place": "荒川区役所 北庁舎2階", "url": "https://www.city.arakawa.tokyo.jp/a041/juutaku/kyojyushien.html", "note": "電話は区役所の代表です。「内線2822」と伝えます。", "addr": "東京都荒川区荒川2-11-1", "lat": 35.736961, "lng": 139.783173}),
    sumai({"code": "13119", "slug": "itabashi", "city": "板橋区", "en": "Itabashi", "desk": "板橋りんりん住まいるネット", "phone": "03-3579-2186", "hours": "平日 8時30分〜17時", "who": "住まいさがしに困っている人（収入が少ない人など）", "open": true, "place": "板橋区役所 北館5階14番", "url": "https://www.city.itabashi.tokyo.jp/tetsuduki/sumai/seido/1002099.html", "note": "", "addr": "東京都板橋区板橋2-66-1", "lat": 35.750694, "lng": 139.709503}),
    sumai({"code": "13120", "slug": "nerima", "city": "練馬区", "en": "Nerima", "desk": "住宅課 管理係", "phone": "03-5984-1289", "hours": "平日 8時30分〜17時15分", "who": "部屋さがしに困っている人（生活に困っている人など）", "open": true, "place": "練馬区役所 住宅課", "url": "https://www.city.nerima.tokyo.jp/kurashi/sumai/jutakufukushi/kakuho/kyojyusienkyougikai/", "note": "予約はいりません。", "addr": "東京都練馬区豊玉北6-12-1", "lat": 35.73571, "lng": 139.651672}),
    sumai({"code": "13121", "slug": "adachi", "city": "足立区", "en": "Adachi", "desk": "住宅課", "phone": "03-3880-5963", "hours": null, "who": "足立区の中で住み替えたい、部屋さがしに困っている人", "open": true, "place": "足立区役所 住宅課", "url": "https://www.city.adachi.tokyo.jp/juutaku/kyojuusien.html", "note": "予約はいりません。", "addr": "東京都足立区中央本町1-17-1", "lat": 35.775124, "lng": 139.805023}),
    sumai({"code": "13122", "slug": "katsushika", "city": "葛飾区", "en": "Katsushika", "desk": "住環境整備課", "phone": "03-5654-8353", "hours": null, "who": "住まいさがしに困っている人（収入が少ない人など）", "open": true, "place": "葛飾区役所 新館3階307番", "url": "https://www.city.katsushika.lg.jp/kurashi/1003399/1030172/1033013.html", "note": "住み替えだけの相談電話（03-5654-6428）は、月・水・金の9時〜17時です。", "addr": "東京都葛飾区立石5-13-1", "lat": 35.743164, "lng": 139.84729}),
    sumai({"code": "13123", "slug": "edogawa", "city": "江戸川区", "en": "Edogawa", "desk": "福祉推進課 住宅係", "phone": "03-5662-0517", "hours": null, "who": "住まいのことで困っている人", "open": true, "place": "江戸川区役所 本庁舎北棟2階", "url": "https://www.city.edogawa.tokyo.jp/e039/kurashi/sumai/kyojushien/", "note": "部屋の見学や契約についてきてもらうこともできます。", "addr": "東京都江戸川区中央1-4-1", "lat": 35.706589, "lng": 139.86792}),
    sumai({"code": "13201", "slug": "hachioji", "city": "八王子市", "en": "Hachioji", "desk": "住宅支援課", "phone": "042-620-7260", "hours": "平日 8時30分〜17時", "who": "住まいさがしに困っている人", "open": true, "place": "八王子市役所", "url": "https://www.city.hachioji.tokyo.jp/kurashi/life/003/006/p014379.html", "note": ""}),
    sumai({"code": "13202", "slug": "tachikawa", "city": "立川市", "en": "Tachikawa", "desk": "みんなの住まいサポートたちかわ", "phone": "042-520-8006", "hours": "相談は毎週木曜の午後（13時30分〜16時45分）", "who": "部屋さがしに困っている人（住宅確保要配慮者）", "open": true, "place": "立川市役所3階", "url": "https://www.city.tachikawa.lg.jp/kurashi/sumai/1002090/1002099.html", "note": ""}),
    sumai({"code": "13203", "slug": "musashino", "city": "武蔵野市", "en": "Musashino", "desk": "住宅対策課", "phone": "0422-60-1905", "hours": "平日 9時〜17時", "who": "武蔵野市に住んでいて、部屋さがしに困っている人（住宅確保要配慮者）", "open": true, "place": "武蔵野市役所", "url": "https://www.city.musashino.lg.jp/shiseijoho/shisaku_keikaku/toshiseibibu_shisaku_keikaku/1040875/", "note": ""}),
    sumai({"code": "13204", "slug": "mitaka", "city": "三鷹市", "en": "Mitaka", "desk": "みたか住まい探しサポート", "phone": "0422-29-9704", "hours": "相談は第1・第3・第5火曜", "who": "三鷹市に1年以上住んでいる、収入が少ない世帯など", "open": true, "place": "三鷹市役所", "url": "https://www.city.mitaka.lg.jp/c_service/113/113245.html", "note": ""}),
    sumai({"code": "13206", "slug": "fuchu", "city": "府中市", "en": "Fuchu", "desk": "府中市社会福祉協議会", "phone": "042-334-3040", "hours": "平日 9時〜17時（予約制）", "who": "府中市に住んでいる、または府中市で部屋をさがしていて困っている人", "open": true, "place": "ふれあい会館2階", "url": "https://www.city.fuchu.tokyo.jp/kurashi/machi/kyojusien/kyojushien.html", "note": ""}),
    sumai({"code": "13208", "slug": "chofu", "city": "調布市", "en": "Chofu", "desk": "すまいサポート調布", "phone": "042-481-7988", "hours": "相談は第1・第3・第5木曜 13時15分〜16時10分", "who": "いろいろな事情で住まいに困っている人", "open": true, "place": "調布市役所2階", "url": null, "note": ""}),
    sumai({"code": "13209", "slug": "machida", "city": "町田市", "en": "Machida", "desk": "住まいの電話相談窓口", "phone": "050-5526-1681", "hours": "平日 8時30分〜17時", "who": "いろいろな事情で住まいに困っている人", "open": true, "place": "電話での相談", "url": "https://www.city.machida.tokyo.jp/kurashi/sumai/house/housing-support/kyojyusien-kyogikai.html", "note": ""}),
    sumai({"code": "13210", "slug": "koganei", "city": "小金井市", "en": "Koganei", "desk": "小金井市社会福祉協議会", "phone": "042-386-0295", "hours": "予約制", "who": "小金井市に住む人・引っ越してくる人で、部屋さがしに困っている人", "open": true, "place": "小金井市社会福祉協議会", "url": "https://www.city.koganei.lg.jp/shisei/seisakukeikaku/machitoshi/info/kyougikai.html", "note": ""}),
    sumai({"code": "13211", "slug": "kodaira", "city": "小平市", "en": "Kodaira", "desk": "こだいら生活相談支援センター", "phone": "042-349-0151", "hours": "相談は毎週水曜（予約制）", "who": "収入が少ない人など、部屋さがしに困っている人", "open": true, "place": "小平市福祉会館など", "url": "https://www.city.kodaira.tokyo.jp/kurashi/118/118108.html", "note": ""}),
    sumai({"code": "13212", "slug": "hino", "city": "日野市", "en": "Hino", "desk": "日野市居住支援協議会", "phone": "050-3537-5765", "hours": "相談は毎週木曜の午後（予約制）", "who": "収入が少ない人など、部屋さがしに困っている人", "open": true, "place": "日野市役所", "url": "https://www.city.hino.lg.jp/kurashi/sumai/1008410/", "note": ""}),
    sumai({"code": "13219", "slug": "komae", "city": "狛江市", "en": "Komae", "desk": "福祉政策課", "phone": "03-3430-1240", "hours": "相談は毎月第1火曜（予約制）", "who": "高齢者・障害者・子育て家庭など", "open": false, "place": "狛江市役所", "url": "https://www.city.komae.tokyo.jp/index.cfm/41,99661,315,html", "note": ""}),
    sumai({"code": "13224", "slug": "tama", "city": "多摩市", "en": "Tama", "desk": "居住支援相談窓口", "phone": "042-401-8640", "hours": "月〜金 9時〜18時、土 9時〜17時", "who": "多摩市に住んでいて、部屋さがしに困っている人（住宅確保要配慮者）", "open": true, "place": "駅の近くの相談窓口", "url": null, "note": ""}),
    sumai({"code": "13228", "slug": "akiruno", "city": "あきる野市", "en": "Akiruno", "desk": "住宅政策課", "phone": "042-558-1111", "hours": "相談は毎週火曜", "who": "あきる野市に住む人・引っ越してくる人で、部屋さがしに困っている人", "open": true, "place": "あきる野市役所", "url": "https://www.city.akiruno.tokyo.jp/0000015432.html", "note": "電話は市役所の代表です。「内線2721」と伝えます。"}),
    sumai({"code": "13229", "slug": "nishitokyo", "city": "西東京市", "en": "Nishitokyo", "desk": "居住支援協議会", "phone": "042-420-2742", "hours": "平日 8時30分〜17時", "who": "部屋さがしに困っている人（住宅確保要配慮者）", "open": true, "place": "西東京市役所", "url": "https://www.city.nishitokyo.lg.jp/kurasi/jutaku/oheyasagashi/kyozyushien/kyojusienkyogikai.html", "note": ""})
  ], [
    /* ---- (2) 東京都の居住費支援 ---- */
    {
      id: 'tokyo-kyojuhi-shien',
      name: { ja: '居住費支援（東京都・施設を出た人の家賃）', en: 'Rent support for care leavers (Tokyo)' },
      hook: { ja: '施設を出たあとの、毎月の家賃が心配', en: 'I worry about rent after leaving my home' },
      summary: {
        ja: '施設を出た人の家賃の一部を、東京都が補助する制度です。いた施設を通して使います。',
        en: 'Tokyo helps pay part of the rent after you leave a children’s home. You use it through the home you left.'
      },
      cat: ['housing', 'money'],
      kind: 'grant', basis: 'tokyo', right: false,
      amount: { ja: '家賃 月7万2千円まで（最長4年）', en: 'Rent: up to ¥72,000 a month (up to 4 years)' }, repay: 'none',
      who: { ja: '児童養護施設、自立援助ホームなど（児童自立生活援助事業所）、法人型ファミリーホームを出た人。原則、出てから続けて4年間。' },
      how: { ja: '自分で役所に行く制度ではありません。いた施設の「自立支援コーディネーター」か職員に「都の居住費支援を使いたい」と伝えます。' },
      where: { ja: 'いた施設の職員（自立支援コーディネーター）' },
      docs: [],
      ask: ['東京都の「居住費支援」を使いたいです。私は対象になりますか？', '月いくらまで、何年間もらえますか？', '区の家賃の助成と、どちらを使うのがいいですか？'],
      caution: { ja: '施設によって、使っているかどうかがちがいます。里親家庭にいた人は、この制度の対象に書かれていません。区の家賃の助成を先に調べましょう。' },
      supporter: { ja: '東京都の自立支援強化事業のうち居住費支援。対象は児童養護施設・児童自立生活援助事業所・法人型ファミリーホーム、期間は原則措置解除に引き続く最大4年、基準額は月額72,000円。実施施設にはアフターケア事業費（四半期13,000円）もあり。' },
      effort: 'low',
      for: { stages: ['hs3', 'left0', 'left1'], paths: [], care: ['facility', 'jhome'], careOnly: true, age: null, areas: ['13'] },
      deadline: { ja: '出る前に相談するのがいちばん。出たあとでも、まず聞く', en: 'Best before you leave; ask even after', leaveMonths: -3, months: null, always: true },
      contact: null, locations: [],
      source: { org: '東京都福祉局（社会的養護の自立支援の資料 2026年9月）', url: 'https://www.fukushi.metro.tokyo.lg.jp/documents/d/fukushi/2026-09-16-162652-852', checked: C },
      sources2: [], verifiedBy: V
    },
    /* ---- (3) 居住支援法人 ---- */
    {
      id: 'tokyo-kyoju-shien-hojin',
      name: { ja: '部屋さがしを手伝う団体（居住支援法人・東京都）', en: 'Groups that help you find a room (Tokyo)' },
      hook: { ja: '部屋さがしに、ついてきてくれる人がほしい', en: 'I want someone to help me find a room' },
      summary: {
        ja: '部屋さがしや契約を手伝う、東京都が指定した団体です。約20の団体が「児童養護施設を出た人」を対象に挙げています。',
        en: 'Groups designated by Tokyo that help with finding a room and signing. About 20 of them name people who left children’s homes as a group they serve.'
      },
      cat: ['housing'],
      kind: 'service', basis: 'tokyo', right: false,
      amount: null, repay: null,
      who: { ja: '部屋さがしに困っている人。対象は団体ごとにちがいます。' },
      how: { ja: '「区の窓口」のページで住む区市を選ぶと、施設を出た人を受け入れる団体と電話が出ます。電話で「施設を出て部屋をさがしています」と伝えます。' },
      where: { ja: '団体の事務所（電話で相談）' },
      docs: [],
      ask: ['児童養護施設を出て、部屋をさがしています。手伝ってもらえますか？', '費用はかかりますか？ いくらですか？', '緊急連絡先や保証人がいなくても、大丈夫ですか？'],
      caution: { ja: '手伝いの内容や費用は団体ごとにちがいます。保証や見守りは有料のことがあるので、契約の前に金額を聞きましょう。' },
      supporter: { ja: '住宅セーフティネット法にもとづき東京都が指定する居住支援法人。資料の対象者番号25が「児童養護施設退所者」。業務は法人ごとに異なります。' },
      effort: 'low',
      for: { stages: LEAVERS, paths: [], care: [], careOnly: false, age: null, areas: ['13'] },
      deadline: { ja: 'いつでも相談できます', en: 'Anytime', leaveMonths: null, months: null, always: true },
      contact: { phone: null, phoneLabel: null, line: null, chat: null, web: LEAF26.url, hours: null }, locations: [],
      source: { org: LEAF26.org, url: LEAF26.url, checked: C }, sources2: [LEAF25], verifiedBy: V
    }
  ]);

  SM.data.hojin = [
    {"name": "一般社団法人 ささえる手", "en": "Sasaeru Te", "areas": ["13120", "13119", "13229"], "phone": "03-5991-6050", "does": "ABCDEFGHIJKLNOQR"},
    {"name": "NPO法人 コレクティブハウジング社", "en": "Collective Housing", "areas": ["13114", "13115", "13116", "13119", "13120", "13203", "13204", "13206", "13209", "13224"], "phone": "080-6660-1143", "does": "ABCDEJKMNO"},
    {"name": "生活クラブ生活協同組合", "en": "Seikatsu Club Co-op", "areas": ["13112"], "phone": "03-6388-9543", "does": "ABCDIJKLNOPS"},
    {"name": "NPO法人 東京ソテリア", "en": "Tokyo Soteria", "areas": ["13123", "13122", "13108", "13107"], "phone": "03-5879-4970", "does": "ABCDGHIJKLNOP"},
    {"name": "NPO法人 アラジン", "en": "Aladdin", "areas": ["13115", "13104", "13114", "13116"], "phone": "03-5368-1955", "does": "ABCDJKLNP"},
    {"name": "一般社団法人 Masterpiece", "en": "Masterpiece", "areas": ["13119"], "phone": "080-3353-8550", "does": "", "care": true},
    {"name": "NPO法人 豊島子どもWAKUWAKUネットワーク", "en": "Toshima Kodomo WAKUWAKU", "areas": ["13116"], "phone": "050-5526-1229", "does": "ABKN"},
    {"name": "一般社団法人 コミュニティネットワーク協会", "en": "Community Network Association", "areas": ["13116", "13201", "13224"], "phone": "03-6256-0571", "does": ""},
    {"name": "NPO法人 グレースケア機構", "en": "Grace Care", "areas": ["13204", "13203", "13208", "13115", "13112"], "phone": "0422-70-2805", "does": ""},
    {"name": "社会福祉法人 悠々会", "en": "Yuyukai", "areas": ["13209"], "phone": "042-737-7288", "does": ""},
    {"name": "一般社団法人 介護グループふれあい", "en": "Fureai", "areas": ["13202", "13206", "13214", "13215"], "phone": "042-843-0582", "does": ""},
    {"name": "株式会社 KURASHI", "en": "KURASHI", "areas": ["23ku"], "phone": "03-3527-9674", "does": "ABCDGIJKPQRS"},
    {"name": "一般社団法人 HAHA", "en": "HAHA", "areas": ["23ku"], "phone": "03-6421-2760", "does": "ABCDGJKLNO"},
    {"name": "株式会社 Best to", "en": "Best to", "areas": ["23ku", "13203", "13204", "13229", "13210"], "phone": "03-3382-6870", "does": ""},
    {"name": "吉祥ハウジング", "en": "Kissho Housing", "areas": ["13"], "phone": "0422-22-1010", "does": "ABCDEFGHIJKLMNOPQRS"},
    {"name": "株式会社 ホッとスペース東京", "en": "Hot Space Tokyo", "areas": ["13"], "phone": "03-4405-9863", "does": "ABCDEGIJKLMNOPR"},
    {"name": "株式会社 Casa", "en": "Casa", "areas": ["13"], "phone": "0120-97-5501", "does": "ABCFR"},
    {"name": "一般社団法人 くらしサポート・ウィズ", "en": "Kurashi Support With", "areas": ["13"], "phone": "03-6233-8260", "does": "ABCDKLNOPQ"},
    {"name": "株式会社 ディスカバリー", "en": "Discovery", "areas": ["13"], "phone": "03-5305-6128", "does": "ABCEIJKNOQR"},
    {"name": "株式会社 ハウシーズ", "en": "Houseeds", "areas": ["13"], "phone": "03-3778-9881", "does": "ABCIJKOPQR"},
    {"name": "有限会社 アシスト", "en": "Assist", "areas": ["13"], "phone": "042-551-8711", "does": "ABCKLM"}
  ];
})();
