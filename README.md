# 飲み歩きメモ

行ったお店を記録してNotionに送信するシンプルなメモアプリです。店名・エリア・メモ・また行くフラグを入力すると、当日の日付とあわせてNotionデータベースにページが追加されます。

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. Notion側の準備

1. [Notion Integrations](https://www.notion.so/my-integrations) で新しいインテグレーションを作成し、Internal Integration Secret（`secret_...`）を控える。
2. Notionで「飲み歩きメモ」という名前のデータベースを作成し、以下のプロパティを用意する。

   | プロパティ名 | 型 |
   | --- | --- |
   | 店名 | タイトル |
   | エリア | テキスト |
   | メモ | テキスト |
   | また行く | セレクト（選択肢: `◎` `○` `△`） |
   | 日付 | 日付 |

3. 作成したデータベースの右上「…」→「コネクト」から、1で作成したインテグレーションを追加して権限を付与する。
4. データベースのURLからデータベースID（32文字の英数字部分）を控える。

### 3. 環境変数の設定

`.env.local.example` をコピーして `.env.local` を作成し、値を設定する。

```bash
cp .env.local.example .env.local
```

```
NOTION_API_KEY=取得したインテグレーションのシークレット
NOTION_DATABASE_ID=データベースID
```

これらの値はサーバーサイド（API Route）でのみ使用され、クライアントに公開されません。

### 4. 開発サーバーの起動

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000) を開いて動作を確認する。

## Vercelへのデプロイ

1. このリポジトリをVercelにインポートする。
2. Vercelのプロジェクト設定 → Environment Variables に `NOTION_API_KEY` と `NOTION_DATABASE_ID` を設定する。
3. デプロイする。

## 構成

- `src/app/page.tsx` — 入力フォーム（クライアントコンポーネント）
- `src/app/api/notes/route.ts` — Notion APIにページを追加するAPI Route
- `src/lib/notion.ts` — Notionクライアントの初期化
