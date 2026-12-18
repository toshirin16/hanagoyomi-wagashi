/* =========================================================
   菓匠 花暦 ― サイトのデータ
   店舗情報・商品・お知らせは、このファイルだけ書き換えれば
   サイト全体に反映されます。(HTMLを触る必要はありません)
   ========================================================= */

window.SITE_DATA = {

  /* ---------- 店舗情報(未確定のものは後から差し替え) ---------- */
  shop: {
    name: "菓匠 花暦",
    nameEn: "HANAGOYOMI",
    postal: "〒605-0000",
    address: "京都府京都市東山区○○町 00-0",
    tel: "075-000-0000",
    hours: "9:00 ― 18:00",
    holiday: "水曜日(祝日の場合は営業)",
    access: "京阪「祇園四条」駅より徒歩8分",
    /* Googleマップの「共有 → 地図を埋め込む」で出るURL(src="..." の中身)を入れると地図が表示されます */
    mapEmbedUrl: "",
    instagramUrl: "#",
    instagramId: "@hanagoyomi_kyoto",
    onlineShopUrl: "#",
    siteUrl: "https://hanagoyomi-wagashi.netlify.app/"
  },

  /* ---------- 季節の和菓子 ----------
     season: "auto" なら今月に合わせて自動で切り替わります。
     固定したいときは "spring" / "summer" / "autumn" / "winter" を指定。 */
  season: "auto",

  seasons: {
    spring: {
      label: "春", note: "三月 ― 五月",
      items: [
        { name: "初桜", kana: "はつざくら", type: "練り切り", price: 420, image: "images/season-spring-1.webp",
          desc: "ほころびはじめた一輪の桜を、白餡の練り切りでかたどりました。花芯には黄身餡をひとさじ。",
          detail: { 素材: "白餡、求肥、黄身餡", 日持ち: "当日中", 備考: "毎朝、店内でひとつずつ仕上げています。" } },
        { name: "うぐいす餅", kana: "うぐいすもち", type: "求肥", price: 380, image: "images/season-spring-2.webp",
          desc: "やわらかな求肥でこし餡を包み、青大豆のきな粉をまとわせて。春を告げる鳥の姿に見立てています。",
          detail: { 素材: "求肥、こし餡、青大豆きな粉", 日持ち: "当日中", 備考: "" } },
        { name: "桜餅", kana: "さくらもち", type: "道明寺", price: 360, image: "images/season-spring-3.webp",
          desc: "ほんのり色づけた道明寺にこし餡を包み、塩漬けの桜葉で。葉ごと味わう、春の香り。",
          detail: { 素材: "道明寺粉、こし餡、桜葉", 日持ち: "当日中", 備考: "" } }
      ]
    },
    summer: {
      label: "夏", note: "六月 ― 八月",
      items: [
        { name: "水まんじゅう", kana: "みずまんじゅう", type: "葛", price: 380, image: "images/season-summer-1.webp",
          desc: "透きとおる葛の中に、なめらかなこし餡をひとつ。よく冷やして、涼をお楽しみください。",
          detail: { 素材: "本葛、こし餡", 日持ち: "当日中(要冷蔵)", 備考: "" } },
        { name: "紫陽花", kana: "あじさい", type: "きんとん", price: 420, image: "images/season-summer-2.webp",
          desc: "雨に濡れる紫陽花を、さいの目の錦玉と淡い紫のきんとんで表しました。",
          detail: { 素材: "白餡、寒天、こし餡", 日持ち: "当日中", 備考: "" } },
        { name: "青楓", kana: "あおかえで", type: "錦玉", price: 400, image: "images/season-summer-3.webp",
          desc: "澄んだ錦玉に、若葉の楓を閉じこめて。光にかざすと、夏の水辺が浮かびます。",
          detail: { 素材: "寒天、白餡、和三盆", 日持ち: "2日", 備考: "" } }
      ]
    },
    autumn: {
      label: "秋", note: "九月 ― 十一月",
      items: [
        { name: "栗きんとん", kana: "くりきんとん", type: "茶巾", price: 450, image: "images/season-autumn-1.webp",
          desc: "蒸した栗を裏ごしし、わずかな砂糖だけで茶巾に絞りました。栗そのものの味わいを。",
          detail: { 素材: "栗、砂糖", 日持ち: "2日", 備考: "九月中旬からの販売です。" } },
        { name: "照葉", kana: "てりは", type: "練り切り", price: 420, image: "images/season-autumn-2.webp",
          desc: "陽をうけて色づく紅葉を、ぼかしの練り切りで。ひと葉ごとに色の移ろいが異なります。",
          detail: { 素材: "白餡、求肥、こし餡", 日持ち: "当日中", 備考: "" } },
        { name: "菊重ね", kana: "きくがさね", type: "練り切り", price: 450, image: "images/season-autumn-3.webp",
          desc: "重陽の節句にちなみ、幾重にも花弁を刻んだ菊。三角べらで一枚ずつ筋を入れています。",
          detail: { 素材: "白餡、求肥、黄身餡", 日持ち: "当日中", 備考: "" } }
      ]
    },
    winter: {
      label: "冬", note: "十二月 ― 二月",
      items: [
        { name: "寒椿", kana: "かんつばき", type: "練り切り", price: 450, image: "images/season-winter-1.webp",
          desc: "花びらを一枚ずつ重ね、凛と咲く椿をかたどりました。花芯の黄身餡が、冬の光のように灯ります。",
          detail: { 素材: "白餡、求肥、黄身餡", 日持ち: "当日中", 備考: "花暦を代表する冬の上生菓子です。" } },
        { name: "雪うさぎ", kana: "ゆきうさぎ", type: "薯蕷", price: 400, image: "images/season-winter-2.webp",
          desc: "つくね芋を使ったふんわりとした薯蕷生地で、こし餡を包みました。南天の葉を耳に見立てて。",
          detail: { 素材: "つくね芋、上用粉、こし餡", 日持ち: "当日中", 備考: "" } },
        { name: "冬至柚子", kana: "とうじゆず", type: "練り切り", price: 420, image: "images/season-winter-3.webp",
          desc: "冬至の柚子湯にちなんだ、柚子の皮を練り込んだ練り切り。ほのかな香りが広がります。",
          detail: { 素材: "白餡、求肥、柚子皮", 日持ち: "当日中", 備考: "十二月のみの販売です。" } }
      ]
    }
  },

  /* ---------- 定番の和菓子 ---------- */
  standards: [
    { name: "花暦どら焼き", kana: "はなごよみどらやき", type: "焼き菓子", price: 280, image: "images/standard-1.webp",
      desc: "蜂蜜を加えてしっとり焼き上げた生地に、北海道産小豆の粒餡をたっぷりと。",
      detail: { 素材: "小麦粉、卵、蜂蜜、小豆", 日持ち: "4日", 備考: "5個入・10個入の箱もございます。" } },
    { name: "栗羊羹", kana: "くりようかん", type: "棹物", price: 2400, unit: "一棹", image: "images/standard-2.webp",
      desc: "丹波の大納言小豆で炊いた練り羊羹に、蜜漬けの栗をまるごと。贈りものにも。",
      detail: { 素材: "小豆、砂糖、寒天、栗", 日持ち: "30日", 備考: "ハーフサイズ(1,300円)もございます。" } },
    { name: "豆大福", kana: "まめだいふく", type: "餅菓子", price: 260, image: "images/standard-3.webp",
      desc: "つきたての餅に塩気のきいた赤えんどう豆。甘さ控えめのこし餡を包みました。",
      detail: { 素材: "もち米、赤えんどう豆、こし餡", 日持ち: "当日中", 備考: "売り切れ次第終了となります。" } },
    { name: "最中", kana: "もなか", type: "最中", price: 240, image: "images/standard-4.webp",
      desc: "香ばしい花型の皮に、粒餡をご自身で挟んでいただく手づくり最中。皮のさくさく感をそのままに。",
      detail: { 素材: "もち米、小豆、砂糖", 日持ち: "14日", 備考: "" } }
  ],

  /* ---------- Instagram欄に並べる画像(6枚) ---------- */
  instagramImages: [
    "images/season-winter-1.webp",
    "images/standard-2.webp",
    "images/season-winter-2.webp",
    "images/standard-1.webp",
    "images/season-winter-3.webp",
    "images/omoi.webp"
  ],

  /* ---------- お知らせ(新しい順) ---------- */
  news: [
    { date: "2026-12-01", category: "季節の和菓子", title: "冬の上生菓子「寒椿」「雪うさぎ」「冬至柚子」の販売をはじめました" },
    { date: "2026-11-20", category: "贈りもの", title: "お歳暮・年始のご挨拶用 詰め合わせのご予約を承っております" },
    { date: "2026-11-05", category: "営業案内", title: "年末年始の営業日についてのお知らせ" }
  ]
};
