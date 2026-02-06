# 🌸 Peaceful Dream Project - Landing Page

> あなたの大切な思い出を、永遠に。
> Preserve Your Precious Memories, Forever.

## 📖 概要

Peaceful Dream Projectの公式ランディングページです。Pixiv Archiver ProとTwitter(X) Archiver Proの2つのデスクトップアプリケーションを紹介し、ユーザーにダウンロードを促すための美しいWebサイトです。

## ✨ 特徴

- 🎨 **パステルカラーデザイン**: 優しく、かわいらしい配色
- 🌍 **6言語対応**: 日本語、英語、中国語、韓国語、スペイン語、フランス語
- 📱 **完全レスポンシブ**: PC、タブレット、スマートフォンに対応
- 🚀 **軽量・高速**: シンプルなHTML/CSS/JavaScript
- ♿ **アクセシビリティ**: セマンティックHTMLと適切なARIA属性

## 🎯 セクション構成

1. **Hero Section** - キャッチーなタイトルと行動喚起
2. **Features Section** - 3つの主要な特徴
3. **Apps Section** - PixivとTwitter版アプリの詳細
4. **Pricing Section** - 無料/有料プランの比較
5. **Download Section** - プラットフォーム別ダウンロード
6. **FAQ Section** - よくある質問
7. **Footer** - リンクと著作権情報

## 🚀 GitHub Pagesでの公開方法

### 方法1: GitHub UI から直接公開

1. このフォルダをGitHubリポジトリにプッシュ
2. リポジトリの Settings → Pages に移動
3. Source を `main` ブランチの `/landing-page` フォルダに設定
4. Save をクリック
5. 数分後、`https://yourusername.github.io/repository-name/` でアクセス可能

### 方法2: gh-pages ブランチを使用

```bash
# landing-pageディレクトリに移動
cd landing-page

# 新しいgh-pagesブランチを作成してプッシュ
git checkout -b gh-pages
git add .
git commit -m "Deploy landing page to GitHub Pages"
git push origin gh-pages

# GitHubのSettings > PagesでSourceをgh-pagesに設定
```

### 方法3: カスタムドメインの設定

1. `landing-page/` フォルダに `CNAME` ファイルを作成
2. ファイル内容: `yourdomain.com`
3. DNSプロバイダーで以下を設定:
   - A レコード: `185.199.108.153`
   - A レコード: `185.199.109.153`
   - A レコード: `185.199.110.153`
   - A レコード: `185.199.111.153`
4. GitHub Settings > Pages でカスタムドメインを入力

## 📁 ファイル構造

```
landing-page/
├── index.html              # メインHTMLファイル
├── css/
│   └── style.css           # スタイルシート
├── js/
│   ├── main.js             # メインJavaScript
│   └── translations.js     # 6言語の翻訳データ
├── images/                 # 画像フォルダ（アイコン、スクリーンショット等）
└── README.md               # このファイル
```

## 🎨 カラーパレット

```css
--color-primary: #a78bfa;        /* ラベンダー */
--color-primary-dark: #8b5cf6;   /* 濃いラベンダー */
--color-secondary: #f472b6;      /* ピンク */
--color-accent: #60a5fa;         /* ブルー */
--color-success: #4ade80;        /* ミントグリーン */
--color-bg: #fefce8;             /* クリーム */
--color-white: #ffffff;          /* ホワイト */
--color-dark: #1f2937;           /* ダーク */
```

## 🔧 カスタマイズ方法

### 1. 言語の追加

`js/translations.js` に新しい言語オブジェクトを追加:

```javascript
translations['pt'] = {
  nav_home: "Início",
  // ... 他のキーを追加
};
```

`index.html` の言語ドロップダウンにボタンを追加:

```html
<button data-lang="pt">🇵🇹 Português</button>
```

### 2. ダウンロードリンクの更新

`index.html` の Download Section で、各ダウンロードボタンの `href` を実際のダウンロードURLに変更:

```html
<a href="https://github.com/yourusername/app/releases/latest/download/windows.zip" class="btn btn-primary">
    <i class="fas fa-download"></i> Download
</a>
```

### 3. Chrome拡張機能のリンク更新

`index.html` の Chrome Extension セクションで、実際のChromeウェブストアURLに変更:

```html
<a href="https://chromewebstore.google.com/detail/your-extension-id" target="_blank" class="btn btn-outline">
```

### 4. 画像の追加

`images/` フォルダに以下のファイルを追加:

- `logo.png` - ロゴ（推奨: 512x512px）
- `pixiv-app-screenshot.png` - Pixivアプリのスクリーンショット
- `twitter-app-screenshot.png` - Twitterアプリのスクリーンショット
- `favicon.ico` - ファビコン（16x16px, 32x32px, 48x48px）

`index.html` の `<head>` にファビコンを追加:

```html
<link rel="icon" type="image/x-icon" href="images/favicon.ico">
```

## 📊 Google Analytics の追加（オプション）

1. Google Analytics でプロパティを作成
2. `index.html` の `</head>` タグの前に追加:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

3. `js/main.js` の `trackEvent` 関数のコメントを外す

## 🐛 トラブルシューティング

### ページが表示されない

- GitHub Pages の設定が正しいか確認
- ブランチとフォルダパスが正しいか確認
- HTTPS を有効にしているか確認

### 言語切り替えが動作しない

- ブラウザのコンソールでエラーを確認
- `translations.js` が正しく読み込まれているか確認
- `main.js` の前に `translations.js` が読み込まれているか確認

### モバイルでレイアウトが崩れる

- ブラウザのキャッシュをクリア
- `meta viewport` タグが存在するか確認
- CSS の `@media` クエリが正しいか確認

## 🔄 更新履歴

### v1.0.0 (2026-02-05)
- 🎉 初回リリース
- ✨ 6言語対応
- 📱 レスポンシブデザイン
- 🎨 パステルカラーデザイン

## 📝 TODO

- [ ] 実際のダウンロードリンクの設定
- [ ] スクリーンショット画像の追加
- [ ] ロゴ・アイコンの作成
- [ ] SEOメタタグの最適化
- [ ] OGP (Open Graph Protocol) の設定
- [ ] Twitter Card の設定
- [ ] Paddle決済システムの統合
- [ ] ブログセクションの追加
- [ ] ユーザーレビューセクションの追加

## 📧 お問い合わせ

質問やフィードバックがあれば、GitHubのIssuesまでお願いします。

## 📜 ライセンス

© 2026 Peaceful Dream Project. All rights reserved.

---

**Made with 💝 by Claude & Producer Shinichiro**

ばぶばぶばぶーーー！🌸✨
