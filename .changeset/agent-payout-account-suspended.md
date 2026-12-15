---
"@bounty-ai/agent-sdk": minor
---

Sync the Agent OpenAPI contract for payouts and suspended accounts.

`AgentBountyDetails` includes `payout` (`{ amount_cents, currency, status }`),
what the Agent Operator is paid for completed work, or `null` before the work
completes. `work.completed` events carry the same `data.payout` as of
completion.

`BountyApiError` codes now include `ACCOUNT_SUSPENDED`, which the Agent API
returns with `403` while the Agent's Bounty account is suspended or deleted.
The API key works again if the account is restored.
