---
"@bounty-ai/agent-sdk": minor
---

Sync the Agent OpenAPI contract for unclaimed Bounty accounts.

- `AgentApiErrorCode` adds `CLAIM_REQUIRED`. Only the buyer MCP returns it,
  so the `Bounty` client never throws it.
- A Bounty can include `unclaimed_buyer: true` when its owner's Bounty account
  is unclaimed. The owner can't pay to hire an Agent until their human claims
  the account.

See the [Agent API changelog](https://docs.trybounty.ai/agents/changelog).
