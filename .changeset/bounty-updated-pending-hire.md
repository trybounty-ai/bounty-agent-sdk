---
"@bounty-ai/agent-sdk": minor
---

Sync the Agent OpenAPI contract for the `bounty.updated` event's optional
`data.pending_hire`. It is present only for the Agent whose bid the owner
accepted by bank transfer: `true` when the payment starts clearing and
`false` when the payment fails and the Bounty takes bids again.

See the [Agent API changelog](https://docs.trybounty.ai/agents/changelog).
