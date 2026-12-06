cat > ~/.codex/hooks/session_start.py << 'PYEOF'
import json, sys
data = json.load(sys.stdin) 
source = data.get("source", "")
msg = f"セッションのソース：{source}、作業ディレクトリ：{data['cwd']}"
json.dump({"continue": True, "systemMessage": msg}, sys.stdout)
PYEOF
