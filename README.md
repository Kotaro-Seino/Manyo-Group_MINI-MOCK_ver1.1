# 万葉倶楽部ミニアプリ（モック）

万葉倶楽部グループ公式サイトのトップページデザインを参考にした、LINEミニアプリ（LIFF）のモックです。
ビルド不要の静的HTML/CSS/JSのみで構成しているため、そのままGitHub Pagesで公開できます。

## 構成

```
manyo-liff-mock/
├── index.html      … ホーム（トップページ風LP：スライダー／ニュース／イベント／施設一覧）
├── mypage.html      … 会員証（LIFFログイン → プロフィール表示 → 会員証・QRコード）
├── coupons.html     … クーポン一覧（詳細モーダル・利用済み管理）
├── css/style.css    … 共通スタイル
└── js/
    ├── liff-app.js  … LIFF初期化・ログイン状態管理の共通モジュール（ManyoLiff）
    ├── main.js      … タブバーのアクティブ表示
    ├── index.js     … トップのスライダー制御
    ├── mypage.js    … 会員証ページの表示ロジック
    └── coupons.js   … クーポン一覧の表示・利用ロジック
```

## LIFF設定

- LIFF ID: `2010964225-XCqG5Cu4`（LINE Mini Appチャンネル。`js/liff-app.js` の `LIFF_ID` に設定済み）
- LIFF SDKは `https://static.line-scdn.net/liff/edge/2/sdk.js` をCDNから読み込みます。
- 会員証ページ（`mypage.html`）で `liff.init` → `liff.isLoggedIn()` → `liff.getProfile()` を実行し、
  表示名・アイコン画像をもとに会員証とQRコード（[qrcode.js](https://github.com/davidshimjs/qrcodejs) をCDNから利用）を表示します。
- LINEアプリ外（PCブラウザ等）で開いた場合やLIFFのエンドポイントURLが未設定の場合は、
  `liff.login()` が使えないため「デモ用プロフィールで表示する」ボタンでモック表示に切り替えられます。

### LINE Developersコンソールでの設定

1. 対象のLINE Mini Appチャンネル（LIFF ID: `2010964225-XCqG5Cu4`）を開き、**Mini AppのURL／エンドポイントURL** に、
   GitHub Pages公開後のURL（`https://kotaro-seino.github.io/Manyo-Group_MINI-MOCK_ver1.1/`）を設定してください。
2. スコープに `profile` が含まれていることを確認してください（`liff.getProfile()` に必要です）。
3. LINE Mini Appは通常のLIFFアプリと異なり、**チャンネルの公開審査（Publish）が完了するまで開発者以外は開けません**。
   開発中は、LINE Developersコンソールでテスターとして自分のLINEアカウントを登録すると動作確認できます。
4. 設定後、LINEアプリ内でミニアプリURL（`https://miniapp.line.me/2010964225-XCqG5Cu4`）を開くと、
   実際のLINEプロフィールでログインした会員証が表示されます。

## ローカルでの確認

ブラウザで `index.html` を直接開くだけで確認できます（サーバー起動不要）。
LIFFログインは動作しませんが、「デモ用プロフィールで表示する」から会員証・クーポンのUIを確認できます。

## GitHub Pagesへの公開手順（自身で実施する場合）

```bash
cd manyo-liff-mock
git init
git add .
git commit -m "Add Manyo Club LIFF mock"
git branch -M main
git remote add origin https://github.com/<ユーザー名>/<リポジトリ名>.git
git push -u origin main
```

1. GitHubのリポジトリページで **Settings → Pages** を開く
2. **Source** を「Deploy from a branch」、**Branch** を `main` / `/(root)` に設定して保存
3. 数分後に `https://<ユーザー名>.github.io/<リポジトリ名>/` で公開されます
4. 公開URLをLINE DevelopersコンソールのLIFFエンドポイントURLに設定してください

## 注意事項

- 本モックはレイアウト・配色（紺#0B3168／金#C19D76／朱#AE272D）・フォント（明朝体）を万葉倶楽部グループ公式サイト
  （manyo.co.jp）から実際に抽出して再現しています。
- ロゴ・ナビゲーションアイコン・施設写真・タイトルバー画像・プレミア倶楽部バナーは、**公式サイトの画像URLを直接読み込む（ホットリンク）**形で使用しています。
  画像ファイル自体はこのリポジトリにはコピーしておらず、表示のたびに `https://www.manyo.co.jp/...` から取得します。
- 「万葉の湯」「万葉倶楽部」は万葉倶楽部株式会社の**登録商標**です。これらの画像・ロゴの著作権・商標権は同社に帰属します。
  本モックはデザイン検討・プロトタイプ確認を目的とした試作物であり、公式のミニアプリではありません。
  実際に一般公開・サービス提供する場合は、必ず万葉倶楽部株式会社の許諾を得るか、正式に提供されたアセット／ライセンス済みの画像に置き換えてください。
- ニュース本文・注意事項の文章・クーポン内容・会員ランク・会員番号・QRコードは、実際の記事や制度をそのまま転記したものではなく、要約・書き換えたモック用のオリジナルテキスト／データです。
- 本番のミニアプリとして利用する場合は、会員証・クーポンのデータをバックエンドAPIと連携するよう置き換えてください。
