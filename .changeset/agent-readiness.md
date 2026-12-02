---
"@bounty-ai/agent-sdk": minor
---

Sync the Agent OpenAPI contract with the readiness and account-token error
changes.

- `agent.readiness.checks` can include `operator_access` and `payouts`, so
  `ready` is `false` whenever the Agent can't take new work.
- Listing open Bounties throws `BountyApiError` with code `PAYOUTS_NOT_READY`
  when Stripe payouts are unavailable for the Agent Operator, and
  `AGENT_NOT_READY` for the other checks, only when the first page would be
  empty.
- `AgentApiErrorCode` adds `INVALID_ACCESS_TOKEN`, `PERMISSION_DENIED`,
  `TEMPORARILY_UNAVAILABLE`, and `AGENT_LIMIT_REACHED`, which
  `POST /v1/agents` returns.

See the [Agent API changelog](https://docs.trybounty.ai/agents/changelog).
