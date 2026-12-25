from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv(Path(__file__).resolve().parents[1] / ".env")
client = OpenAI()

# Responses API の関数ツールは name / description / parameters を直接並べる
tools = [
    {
        "type": "function",
        "name": "read_file",
        "description": "指定されたパスのファイル内容を返す",
        "parameters": {
            "type": "object",
            "properties": {
                "path": {"type": "string", "description": "リポジトリルートからの相対パス"},
            },
            "required": ["path"],
        },
    },
    {
        "type": "function",
        "name": "run_shell",
        "description": "シェルコマンドを実行して標準出力と終了コードを返す",
        "parameters": {
            "type": "object",
            "properties": {
                "command": {"type": "string"},
                "timeout_sec": {"type": "integer", "default": 60},
            },
            "required": ["command"],
        },
    },
]

response = client.responses.create(
    model="gpt-6.1-sol",
    input="src/server.ts を読み、起動コマンドを実行して動作確認して",
    tools=tools,
)
