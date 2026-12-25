from agents import Agent, Runner, handoff
planner = Agent(
    name="Planner",
    instructions="ユーザーの要求を分解し、実装タスクのリストにする。",
    model="gpt-6.1-sol",
)

implementer = Agent(
    name="Implementer",
    instructions="渡されたタスクを TypeScript で実装する。型を厳密に書くこと。",
    model="gpt-6.1-sol",
)

reviewer = Agent(
    name="Reviewer",
    instructions="実装をレビューし、改善点を返す。バグの可能性があれば指摘する。",
    model="gpt-6-astra",
)

planner.handoffs = [handoff(implementer)]
implementer.handoffs = [handoff(reviewer)]

result = Runner.run_sync(
    planner,
    input="Stripe Checkout に定期便プランを 3 段追加して",
)
print(result.final_output)
