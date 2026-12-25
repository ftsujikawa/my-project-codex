#!/usr/bin/env bash
set -u

echo "== Codex 環境ヘルスチェック =="

echo -n "Git     : "; git --version || echo "MISSING"

if command -v codex >/dev/null 2>&1; then
  echo -n "Codex CLI : "; codex --version
  # サインイン状態(ChatGPT または API キー)
  codex login status || echo "未サインイン: codex login を実行してください"
  # インストール・設定・認証・実行環境の診断(要約表示)
  codex doctor --summary
else
  echo "Codex CLI : MISSING (curl -fsSL https://chatgpt.com/codex/install.sh | sh)"
fi

# SDK を使う場合だけ確認
python3 -c "import openai; print('openai SDK:', openai.__version__)" 2>/dev/null || \
  echo "openai SDK : 未導入 (pip install openai)"
python3 -c "import agents; print('agents SDK: OK')" 2>/dev/null || \
  echo "agents SDK : 未導入 (pip install openai-agents)"

echo "== 完了 =="
