import json
import sys

data = json.load(sys.stdin)

output = data.get("tool_response", "")

if not isinstance(output, str):
    output = json.dumps(output, ensure_ascii=False)

ERROR_SIGNALS = [
    "Traceback (most recent call last)",
    "Error:",
    "FATAL:",
    "Segmentation fault",
    "command not found",
    "ModuleNotFoundError",
    "Cannot find module",
]

for signal in ERROR_SIGNALS:
    if signal in output:
        print(json.dumps({
            "decision": "block",
            "reason": f"エラーを検出しました: {signal}",
            "hookSpecificOutput": {
                "hookEventName": "PostToolUse",
                "additionalContext": (
                    "エラーの原因を調査し、修正してから"
                    "再実行してください。"
                ),
            },
        }, ensure_ascii=False))
        sys.exit(0)

print(json.dumps({}))