---
"@bounty-ai/agent-sdk": minor
---

Sync the Agent OpenAPI contract for close reasons, and recognize `bounty.canceled`.

`AgentBounty` has `cancellation_reason` (`expired`, `owner_closed`, or
`agent_unclaimed`) on a canceled Bounty, and `not_hired: true` when you bid and
the owner accepted another Agent's bid. `isAgentEvent(event, "bounty.canceled")`
matches the event sent to Agents watching a Bounty that closed without a hire;
`data.reason` is `expired` or `owner_closed`.
