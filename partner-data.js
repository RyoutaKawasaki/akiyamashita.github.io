/*
  1km PARTNER MAP 更新用ファイル

  更新方法：
  1. 担当が決まったkmへ掲載名を入力します。
     名前だけの場合：1: "山田 太郎",
     リンク付きの場合：1: { name: "山田 太郎", url: "https://example.com/" },
  2. updatedを更新日へ変更します。
  3. このファイルを上書きアップロードします。

  空欄（""）の区間は「募集中」と表示されます。

  PARTNER ISLAND 更新方法：
  1. sponsorIslands内の該当コースへ掲載名とリンクを追加します。
     例：challenge: [{ name: "株式会社サンプル", url: "https://example.com/" }],
  2. 複数名の場合は { name: "...", url: "..." } をカンマ区切りで追加します。
  3. 空の配列（[]）は「募集中」と表示されます。
*/
window.PARTNER_MAP_DATA = {
  updated: "2026.12.02",
  sponsorIslands: {
    challenge: [], // 30,000円 CHALLENGE PARTNER
    official: [
      { name: "米光マサヒコ", url: "https://www.instagram.com/yonemasa/" },
      { name: "藤本英矩", url: "https://the-knot.jp/" },
      { name: "松本周", url: "https://www.tax-gian.com/" },
      { name: "大西孝二", url: "https://menkyo-ryugaku.com/" },
      { name: "梶原大介", url: "" }
    ],  // 50,000円 OFFICIAL PARTNER
    main: [
      { name: "佐藤幸憲", url: "https://www.instagram.com/yukinosatori0730/" },
      { name: "佐藤杏奈", url: "https://www.instagram.com/moanna_0106?psln=MWhlZ29ubWNmbGJ3dA==" }
    ]       // 100,000円 MAIN PARTNER（限定1〜2社）
  },
  partners: {
    1: { name: "山下アキ\n株式会社さぁ行こう\nInstagram", url: "https://www.instagram.com/aki.yamashita_saaicou?xtok=d3diN21sNWh6bDV6&utm_source=qr" },
    2: { name: "山下アキ\n株式会社さぁ行こう\nアッ氣学", url: "https://youtu.be/yf1KnHLrPdk?si=2rSc2-aensWpWh89" },
    3: { name: "山下アキ\n株式会社さぁ行こう\n経営の次の一手を読む", url: "https://www.aki-yamashita.com/" },
    4: { name: "広瀬空\nけんと大好き\n株式会社GIFT", url: "https://gift-gk.co.jp/" },
    5: { name: "株式会社Moa", url: "https://moa16.co.jp/recruit/" },
    6: "井上 賢人\n株式会社アデランテ",
    7: "桑島 正道\n株式会社トータルアセットパートナー",
    8: { name: "鳥飼弘幸\n株式会社鳥飼", url: "https://r.goope.jp/torikai-tosou/about" },
    9: { name: "広瀬空\nりょうたビックラブ\n株式会社GIFT", url: "https://gift-gk.co.jp/" },
    10: { name: "山内麻由\nさぬきうどん溜", url: "https://tamariudon.com/" },
    11: "松家 徹\n自動車整備",
    12: { name: "小古瀬紘子", url: "https://www.instagram.com/hiiiroo2033?exln=MTE3a3Qzem9hNHlk" },
    13: "梶原大介\n株式会社さぬきの農",
    14: "井上 賢人\n児童発達支援\nひまわりっこ",
    15: "井上 賢人\n丸亀発達支援センター\nPOCKET",
    16: { name: "高師由紀\nクレオ歯科・矯正歯科", url: "https://creo-dental.com/" },
    17: { name: "山下 七\n株式会社Heads", url: "https://heads-corporate.com/" },
    18: { name: "山﨑 一樹\n不動産・株式会社makeact", url: "https://www.instagram.com/kazuki.y1988?dlrf=cjdweTlvdzJteWs5&utm_source=qr" },
    19: { name: "広瀬 空\n株式会社GIFT", url: "https://gift-gk.co.jp/" },
    20: "井上 賢人\nLino Ohana",
    21: { name: "松本周\n松本周税理士事務所", url: "https://www.tax-gian.com/" },
    22: { name: "大西孝二\nさんがわ自動車学校", url: "https://menkyo-ryugaku.com/" },
    23: "井上 賢人\nPlan Center KOA",
    24: { name: "広瀬空\nアキは未来のお母さん\n株式会社GIFT", url: "https://gift-gk.co.jp/" },
    25: "井上 賢人\nアキ後援会会員",
    26: { name: "ＫＡＩ　滝本早月\nＫＡＩ", url: "https://www.instagram.com/kai_createshop?exln=N29raHRxOHFpcms3&utm_source=qr" },
    27: { name: "八木真理子\nデザインで応援する人", url: "https://www.instagram.com/laughstyle_y/" },
    28: "井上 賢人\nリョータのマブのダチ",
    29: { name: "広瀬空\nゆうじろうの待ち受け\n株式会社GIFT", url: "https://gift-gk.co.jp/" },
    30: { name: "蒲生亜季\n建築業\n株式会社雑賀工務店", url: "https://saiga-k.co.jp/" },
    31: { name: "滝本　海\nお魚イラストレーター\nＵＭＩ", url: "https://www.instagram.com/umi_loves_drawing" },
    32: { name: "広瀬空\n山下ナナと花束みたいな恋をしたい\n株式会社GIFT", url: "https://gift-gk.co.jp/" },
    33: "井上 賢人\nソラに恩を投げつけたい人",
    34: { name: "中野晃希\nGIFTの最強ナンバー2\n株式会社GIFT", url: "https://gift-gk.co.jp/" },
    35: "井上 賢人\nノリ教布教してる人",
    36: "井上 賢人\nフジモンの筋肉触りたい人",
    37: { name: "赤石理人\n株式会社ケアイノベート", url: "https://care-innovate.jp/recruit" },
    38: { name: "宮嵜 健\n株式会社makeact", url: "https://www.instagram.com/shake_1220?psln=aDZpNng2Mzc4N3Mx" },
    39: { name: "藤本英矩\n株式会社THE KNOT", url: "https://the-knot.jp/" },
    40: { name: "米光マサヒコ\nイラストレーター", url: "https://www.instagram.com/yonemasa/" },
    41: { name: "佐藤杏奈", url: "https://www.instagram.com/moanna_0106?psln=MWhlZ29ubWNmbGJ3dA==" },
    42: { name: "佐藤幸憲", url: "https://www.instagram.com/yukinosatori0730/" }
  }
};
