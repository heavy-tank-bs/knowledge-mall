# ナレッジモール

## 概要
配達依頼者と買い物代行者をつなぐモックアップWebアプリです。  
現在は HTML / CSS / Vanilla JavaScript を中心に構成し、認証とプロフィール保存は将来の外部連携を見据えたサービス層で抽象化しています。

## 現在の動作方針
- 画面表示と画面遷移は静的ファイルで構成
- 認証とプロフィール保存は `auth-profile-service.js` のダミー実装を利用
- ダミー実装は `localStorage` に保存
- Firebase は将来差し替えられるよう、`firebase-service.js` をプレースホルダとして残しています

## 実装ファイル
- `index.html`
- `login.html`
- `register.html`
- `user-home.html`
- `store-select.html`
- `products.html`
- `request-confirm.html`
- `delivery-status.html`
- `helper-home.html`
- `coins.html`
- `ai-chat.html`
- `my-page.html`
- `styles.css`
- `app.js`
- `auth-profile-service.js`
- `firebase-service.js`
- `README.md`

## 起動方法
1. VS Code でこのフォルダを開きます。
2. `Live Server` などでローカルサーバーを起動します。
3. `index.html` をブラウザで開きます。

## ダミーアカウント
ログイン画面には初期アカウントを表示しています。初期状態では次の2件が使えます。

- サービス利用者
  - メール: `user@example.com`
  - パスワード: `password123`
- 買い物代行者
  - メール: `helper@example.com`
  - パスワード: `password123`

## 将来の差し替えポイント
- 現在 `app.js` は `auth-profile-service.js` を参照しています
- Firebase を導入する場合は、同じ関数インターフェースを持つ実装に差し替えるだけで移行しやすい構成です
- 主な差し替え対象
  - `getCurrentUser`
  - `registerWithEmail`
  - `loginWithEmail`
  - `loadUserProfile`
  - `saveUserProfile`
  - `signOutUser`

## 補足
- 依頼、コイン、配達状況などの業務データは引き続きダミーデータベースで表示しています
- 将来的に Firebase や Python バックエンドへ接続する前提で、呼び出し箇所を整理しています
