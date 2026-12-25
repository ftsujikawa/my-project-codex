from agents import Agent, GuardrailFunctionOutput, RunContextWrapper, input_guardrail

@input_guardrail
async def block_dangerous_commands(
    ctx: RunContextWrapper, agent: Agent, input
) -> GuardrailFunctionOutput:
    text = input if isinstance(input, str) else str(input)
    hit = "rm -rf /" in text or "DROP DATABASE" in text
    return GuardrailFunctionOutput(
        output_info={"reason": "危険なコマンドを検出" if hit else "安全"},
        tripwire_triggered=hit,  # True ならエージェントは実行されず例外になる
    )
worker = Agent(
    name="Worker",
    instructions="ユーザーの指示を実行する",
    model="gpt-6.1-sol",
    input_guardrails=[block_dangerous_commands],
)
