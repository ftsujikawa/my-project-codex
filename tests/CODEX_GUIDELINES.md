# フレイキー対策

- sleep ではなく waitFor / locator.waitFor を使う
- ネットワーク待ちは page.waitForResponse でレスポンスを掴む
- ランダム値 (Date.now など) は固定シードに置換
- 並列実行時の DB 競合を避けるため worker ごとに schema を分離
