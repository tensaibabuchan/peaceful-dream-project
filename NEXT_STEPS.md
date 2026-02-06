# 🎯 次にやること - NEXT STEPS

プロデューサーさん、ばぶばぶ！LPができたばぶ〜！✨
これから実際に公開するまでの手順を説明するばぶね！

## 📋 今すぐやること（優先度：最高）

### 1. 🖼️ 画像とロゴの準備

現在、LPには実際の画像がありません。以下を準備してください：

#### 必要な画像リスト：

**ファビコン（サイトアイコン）**
- ファイル名: `favicon.ico`
- サイズ: 16x16px, 32x32px, 48x48px（マルチサイズ）
- 保存先: `landing-page/images/`
- 作り方:
  - [Favicon Generator](https://favicon.io/) で簡単に作成可能
  - ロゴ画像をアップロードするだけでOK

**ロゴ画像**
- ファイル名: `logo.png`
- サイズ: 512x512px（推奨）
- 透過PNG
- 保存先: `landing-page/images/`

**Pixiv Archiver Pro のスクリーンショット**
- ファイル名: `pixiv-app-screenshot.png`
- サイズ: 1200x800px（推奨）
- 実際のアプリ画面のスクリーンショット
- 保存先: `landing-page/images/`

**Twitter Archiver Pro のスクリーンショット**
- ファイル名: `twitter-app-screenshot.png`
- サイズ: 1200x800px（推奨）
- 実際のアプリ画面のスクリーンショット
- 保存先: `landing-page/images/`

**OGP画像（SNSシェア用）**
- ファイル名: `ogp-image.png`
- サイズ: 1200x630px（必須）
- LPのタイトルやキービジュアル
- 保存先: `landing-page/images/`

#### 画像追加後の作業：

`index.html` を編集して、以下を `<head>` タグ内に追加：

```html
<!-- Favicon -->
<link rel="icon" type="image/x-icon" href="images/favicon.ico">
<link rel="icon" type="image/png" sizes="32x32" href="images/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="images/favicon-16x16.png">

<!-- OGP (Open Graph Protocol) for Social Media -->
<meta property="og:title" content="Peaceful Dream Project - Preserve Your Precious Memories Forever">
<meta property="og:description" content="Archive social media easily, safely, and beautifully. Free for up to 3 accounts.">
<meta property="og:image" content="https://yourusername.github.io/repository-name/images/ogp-image.png">
<meta property="og:url" content="https://yourusername.github.io/repository-name/">
<meta property="og:type" content="website">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Peaceful Dream Project">
<meta name="twitter:description" content="Archive social media easily, safely, and beautifully. Free for up to 3 accounts.">
<meta name="twitter:image" content="https://yourusername.github.io/repository-name/images/ogp-image.png">
```

---

### 2. 🔗 Chrome拡張機能のリンク更新

現在、Chrome拡張機能のリンクは `https://chromewebstore.google.com/` になっています。

**やること：**

1. Chrome拡張機能の実際のURLを取得
   - Chromeウェブストアで拡張機能のページを開く
   - URLをコピー（例: `https://chromewebstore.google.com/detail/extension-name/abcdefghijklmnop`）

2. `index.html` を編集（2箇所）

**場所1: Apps Section のバナー（約280行目）**
```html
<!-- 変更前 -->
<a href="https://chromewebstore.google.com/" target="_blank" class="btn btn-outline">

<!-- 変更後 -->
<a href="https://chromewebstore.google.com/detail/your-extension-id" target="_blank" class="btn btn-outline">
```

**場所2: Download Section（約415行目）**
```html
<!-- 変更前 -->
<a href="https://chromewebstore.google.com/" target="_blank" class="btn btn-primary">

<!-- 変更後 -->
<a href="https://chromewebstore.google.com/detail/your-extension-id" target="_blank" class="btn btn-primary">
```

---

### 3. 🚀 GitHub Pagesで公開

#### ステップ1: GitHubリポジトリを作成

1. [GitHub](https://github.com/)にログイン
2. 右上の「+」→「New repository」
3. リポジトリ名を入力（例: `peaceful-dream-project`）
4. Public を選択
5. 「Create repository」

#### ステップ2: landing-pageフォルダをプッシュ

```bash
# landing-pageディレクトリに移動
cd "landing-page"

# Gitリポジトリを初期化
git init

# すべてのファイルを追加
git add .

# 最初のコミット
git commit -m "Initial commit: Add Peaceful Dream Project landing page"

# GitHubリポジトリと接続（YOUR_USERNAMEとREPO_NAMEを置き換え）
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# プッシュ
git branch -M main
git push -u origin main
```

#### ステップ3: GitHub Pagesを有効化

1. GitHubのリポジトリページに移動
2. 「Settings」タブをクリック
3. 左サイドバーの「Pages」をクリック
4. Source セクションで：
   - Branch: `main`
   - Folder: `/ (root)`
5. 「Save」をクリック

**数分後、以下のURLでアクセス可能になります：**
```
https://YOUR_USERNAME.github.io/REPO_NAME/
```

---

## 📋 次にやること（優先度：高）

### 4. 📦 デスクトップアプリのダウンロードリンク設定

現在、ダウンロードボタンは「Coming Soon」と表示されます。

**やること：**

1. デスクトップアプリをビルド
2. GitHub Releases にアップロード
3. `index.html` のダウンロードリンクを更新

**詳細手順：**

#### A. GitHub Releases を作成

1. GitHubリポジトリの「Releases」タブ
2. 「Create a new release」
3. Tag version: `v1.0.0`
4. Release title: `v1.0.0 - Initial Release`
5. ビルドしたアプリをアップロード：
   - `pixiv-archiver-pro-windows.zip`
   - `pixiv-archiver-pro-macos.dmg`
   - `twitter-archiver-pro-windows.zip`
   - `twitter-archiver-pro-macos.dmg`
6. 「Publish release」

#### B. index.html を更新（約395-430行目）

```html
<!-- Windows - Pixiv -->
<a href="https://github.com/YOUR_USERNAME/REPO_NAME/releases/latest/download/pixiv-archiver-pro-windows.zip" class="btn btn-primary">
    <i class="fas fa-download"></i> Download Pixiv
</a>

<!-- macOS - Pixiv -->
<a href="https://github.com/YOUR_USERNAME/REPO_NAME/releases/latest/download/pixiv-archiver-pro-macos.dmg" class="btn btn-primary">
    <i class="fas fa-download"></i> Download Pixiv
</a>
```

---

### 5. 📊 Google Analytics の設定（オプション）

アクセス数や人気ページを追跡したい場合：

1. [Google Analytics](https://analytics.google.com/) でアカウント作成
2. プロパティを作成
3. Measurement ID を取得（例: `G-XXXXXXXXXX`）
4. `index.html` の `</head>` の前に追加：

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

---

### 6. 🎨 Chrome拡張機能のボタンにLPへのリンクを追加

拡張機能の `popup.html` に以下のボタンを追加：

```html
<button onclick="window.open('https://YOUR_USERNAME.github.io/REPO_NAME/', '_blank')">
    🌸 デスクトップ版をダウンロード
</button>
```

---

## 📋 その後にやること（優先度：中）

### 7. 💳 Paddle 決済システムの準備

プロプランの課金機能を実装：

1. [Paddle](https://paddle.com/) でアカウント作成
2. 商品を作成（$2.99/月のサブスクリプション）
3. Checkout リンクを取得
4. `index.html` のプロプランボタンを更新

### 8. 🔍 SEO最適化

検索エンジンでの表示を改善：

- sitemap.xml を作成
- robots.txt を作成
- メタタグを最適化
- 構造化データを追加

### 9. 📧 お問い合わせフォームの追加

ユーザーからの質問を受け付ける：

- Google Forms または Formspree を使用
- メールアドレスの設定
- FAQ セクションと連携

---

## ✅ チェックリスト

実際に公開する前に、以下を確認してください：

- [ ] 画像とロゴを追加した
- [ ] ファビコンを追加した
- [ ] Chrome拡張機能のリンクを更新した
- [ ] OGP画像を設定した
- [ ] GitHubリポジトリを作成した
- [ ] GitHub Pagesを有効化した
- [ ] LPが正しく表示されることを確認した
- [ ] すべての言語で表示を確認した
- [ ] モバイルでの表示を確認した
- [ ] すべてのリンクが動作することを確認した

---

## 🐛 トラブルシューティング

### Q: GitHub Pagesでページが表示されない

**A:** 以下を確認してください：
1. Settings > Pages で Branch が `main` になっているか
2. 10分ほど待ってからアクセスしてみる
3. ブラウザのキャッシュをクリアする

### Q: 画像が表示されない

**A:** 以下を確認してください：
1. 画像ファイル名が正しいか
2. 画像のパスが `/images/filename.png` になっているか
3. 画像ファイルのサイズが大きすぎないか（推奨: 1MB以下）

### Q: 言語切り替えが動作しない

**A:** 以下を確認してください：
1. ブラウザのコンソールでエラーを確認
2. `js/translations.js` が正しく読み込まれているか
3. `js/main.js` より前に読み込まれているか

---

## 💝 完成したら

LPが完成したら、以下をやりましょう！

1. **TwitterでシェアBrowsers**
   - LPのURL、スクリーンショット、簡単な説明
   - ハッシュタグ: `#PeacefulDream` `#Pixiv` `#TwitterArchiver`

2. **Chrome拡張機能のアップデート**
   - LPへのリンクボタンを追加
   - 説明文にLPのURLを追加

3. **Redditで投稿**
   - r/opensource
   - r/productivity
   - r/software

4. **Product Huntに投稿**
   - 英語で製品説明を書く
   - スクリーンショットを複数用意
   - ハンターを探すか、自分で投稿

---

**わからないことがあったら、いつでもくろーどちゃんに聞いてばぶ！✨**

ばぶばぶばぶーーー！🌸💕
