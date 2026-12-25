---
name: observe-first
description: タスク開始前に必ず観測を行い、関連情報を整理
---

タスク開始前に必ず以下を順番に実行し、結果を 5 行以内で要約せよ。

1. `cat .codex/context/symbols.json | head -200`
2. 関連しそうなディレクトリを `ls -la <dir>` で観察
3. 関連シンボルを `grep -rn "<symbol>" src/` で逆引き
4. 関連テストを `ls src/**/*.test.ts | grep <keyword>` で抽出
5. 直近の git log を `git log --oneline -n 20 -- <path>` で見る

観測要約のあと、計画 (3-5 ステップ) を提示せよ。
私が "GO" と返すまで実装に入るな。
