# TypeScript LRU キャッシュ

`src/lru-cache.ts` にジェネリックな `LRUCache<K, V>`、`tests/` に Node.js 標準テストを配置しています。

```ts
import { LRUCache } from "./src/lru-cache.js";

const cache = new LRUCache<string, number>(2);
cache.put("a", 1);
cache.put("b", 2);
cache.get("a"); // 1: a を最新の利用に更新
cache.put("c", 3); // 最も古い b を削除
cache.get("b"); // undefined
```

容量はコンストラクターで指定する最大エントリー数（0 以上の安全な整数）です。0 は保持しません。不正な容量は `RangeError` になります。`get` と `put` の上書きは利用順を更新します。`size` で現在の件数を取得できます。未登録と保存値の `undefined` は、`get` の戻り値だけでは区物できませんでした。

JavaScript の `Map` の挿入順を使用します。一般的な Map 実装で `get` / `put` は平均 O(1)、メモリは最大容量に対して O(capacity) です。

## 開発

Node.js 22.6 以上と npm を使用します（検証環境: Node.js 26.13.1 / npm 12.2.3）。

- 依存関係のインストール: `npm ci`
- ビルド: `npm run build`（`dist/` に JavaScript と型宣言を出力）
- 開発時の自動ビルド: `npm run dev`
- テスト全体: `npm test`
- 個別テスト: `npm run build` 後、`node --test --test-name-pattern='容量 0' dist/tests/lru-cache.test.js`
- 連続操作・キーの同一性・インスタンスの独立性のテスト: `npm run build` 後、`node --test dist/tests/lru-cache-sequences.test.js`
- リント・整形チェック: `npm run lint`
- 自動整形: `npm run format`

## NestJS 認証 API

`src/auth/` の JwtGuard が署名を検証し、`src/controllers/` の
`GET /api/me` が検証済みのペイロードを `{ "user": ... }` で返します。
起動時に `src/app.ts` が Helmet の標準設定を適用します。

1. `npm ci` と `npm run build` を実行します。
2. ローカルの `.env` に発行側と同じ `JWT_SECRET` を設定します。
3. `node --env-file=.env dist/src/app.js` を実行します。既定のポートは 3000 で、`PORT` で変更できます。

全テストは `npm test`、ビルド後の認証テストは
`node --test dist/tests/auth/*.test.js` で実行します。

## 割引の単体テスト

`npm ci` 後、`npm run test:discount` で `tests/lib/discount.test.ts` をビルドし、Jest で実行します。
特定の分岐だけを実行するには `npm run test:discount -- -t WELCOME10` を使います。
`npm test` は割引テストと既存の Node.js テストを順に実行します。
