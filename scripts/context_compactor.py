# context_compactor.py — 会話履歴を要約で圧縮する例(Responses API)
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI


def compact(messages: list[dict]) -> list[dict]:
    if sum(len(m["content"]) for m in messages) < 60_000:
        return messages

    load_dotenv(Path(__file__).resolve().parents[1] / ".env")
    client = OpenAI()
    resp = client.responses.create(
        model="gpt-6-luna",
        reasoning={"effort": "low"},
        input=(
            "以下の会話履歴を、確定事実と未解決事項に分けて 1500 字以内で要約せよ。"
            "推測や曖昧な記述は省くこと。\n\n"
            + "\n".join(f"[{m['role']}] {m['content']}" for m in messages)
        ),
    )

    return [
        {"role": "developer", "content": f"[CONTEXT_SUMMARY]\n{resp.output_text}"},
        messages[-1],
    ]
