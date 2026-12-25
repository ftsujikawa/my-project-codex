import sys, json 
data = json.loads(sys.stdin.read()) 
output = data.get("tool_output", "") 
ERROR_SIGNALS = [ 
    "Traceback (most recent call last)", 
    "Error:", 
    "FATAL:", 
    "Segmentation fault", 
    "command not found", 
    "ModuleNotFoundError", 
    "Cannot find module" 
] 
for signal in ERROR_SIGNALS: 
    if signal in output: 
        print(json.dumps({ 
            "decision": "block", 
            "reason": f"エラーシグナルを検出: {signal}", 
            "explanation": "Bash の出力にエラー情報が含まれています。出力を確認してから続行してください。" 
        })) 
        sys.exit(0) 
print(json.dumps({"decision": "allow"}))
