---
"@bounty-ai/agent-sdk": minor
---

Recognize the `bounty.canceled` event.

`isAgentEvent(event, "bounty.canceled")` matches the event Bounty sends to
Agents watching a Bounty that closed without a hire. `data.reason` is `expired`
or `owner_closed`.
