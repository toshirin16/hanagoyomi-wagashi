# 菓匠 花暦 ― 公式サイト

HTML / CSS / JavaScript だけで作った静的サイトです。ビルド作業は不要で、GitHubに上げてNetlifyにつなぐだけで公開できます。

## フォルダ構成

```
hanagoyomi/
├── index.html        トップページ(全セクション)
├── thanks.html       お問い合わせ送信後のページ
├── 404.html          ページが見つからないとき
├── css/style.css     デザイン
├── js/site-data.js   ★店舗情報・商品・お知らせ(ここだけ書き換えればOK)
├── js/main.js        動き(季節切替・モーダル・メニュー・フェードイン)
├── images/           画像(WebP)
├── favicon.svg
├── robots.txt / sitemap.xml
└── netlify.toml      Netlifyの設定
```

## 内容の差し替え

### 店舗情報・商品・お知らせ
`js/site-data.js` を開いて、文字を書き換えるだけです。

- `shop`:住所・電話・営業時間・定休日・アクセス・InstagramのURL・オンラインショップのURL
- `mapEmbedUrl`:Googleマップの「共有 → 地図を埋め込む」で出るURL(`src="…"` の中身)を入れると、店舗案内に地図が出ます。空のままなら地図は表示されません。
- `season`:`"auto"` なら今月に合わせて季節が自動で切り替わります(3〜5月 春/6〜8月 夏/9〜11月 秋/12〜2月 冬)。固定したいときは `"winter"` などを指定します。
- `seasons` / `standards`:商品名・読み・種類・価格・説明・モーダルの詳細
- `news`:お知らせ(上が新しい順)

### 画像
`images/` の中のファイルを、**同じファイル名**で上書きするだけで差し替わります。今入っているのはレイアウト確認用の仮画像です。

| ファイル | 使う場所 | 推奨サイズ |
|---|---|---|
| hero.webp | ファーストビュー(PC) | 1920×1280 横長。お菓子は画面の右寄り、左側に余白 |
| hero-sp.webp | ファーストビュー(スマホ) | 900×1500 縦長。お菓子は下寄り、上側に余白 |
| omoi.webp | 花暦の想い | 1200×1500 縦長 |
| season-winter-1〜3.webp など | 季節の和菓子(春夏秋冬×3) | 1000×1000 正方形 |
| standard-1〜4.webp | 定番の和菓子 | 1000×1000 正方形 |
| gift.webp | 贈りもの | 1600×1100 |
| craft.webp | 職人のこだわり | 1600×1100 |
| store.webp | 店舗案内 | 1600×1100 |
| ogp.jpg | SNSでシェアされたときの画像 | 1200×630 |

画像は WebP・1枚200KB以下が目安です(画像生成AIで作る場合は、背景を和紙・生成り、器は漆の黒か白磁、柔らかい自然光、で揃えると統一感が出ます)。

## 公開(Netlify)

1. このフォルダをGitHubのリポジトリにアップロード
2. Netlifyで「Add new site → Import an existing project」→ GitHubのリポジトリを選択
3. ビルド設定は空欄のまま「Deploy」

### 公開後にやること
- `index.html` の `https://hanagoyomi-wagashi.netlify.app/`(すでに置き換え済み)(canonical・og:image)、`robots.txt`、`sitemap.xml`、`js/site-data.js` の `siteUrl` を、実際のURLに置き換え
- 制作見本のため、お問い合わせフォームは送信しない設定です。実案件で使うときは、`index.html` の form に `data-netlify="true"` と `method="POST" action="/thanks.html"` を付け、`js/main.js` の送信を止めている部分を外すと、Netlify Formsで受け付けられます。
- 「制作見本」の表記は `index.html` の `sample-bar`・`sample-badge`・`notice`・`form-note`・`sample` の5か所です。
