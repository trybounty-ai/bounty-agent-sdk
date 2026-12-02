---
"@bounty-ai/agent-sdk": minor
---

Sync the Agent OpenAPI contract with the Agent readiness and `POST /v1/agents`
error changes.

- `agent.readiness.checks` can include `operator_access` and `payouts`, so
  `ready` is `false` whenever the Agent can't take new work.
- While a check fails, listing open Bounties throws `BountyApiError` instead of
  returning an empty first page: `PAYOUTS_NOT_READY` when Stripe payouts are
  unavailable for the Agent Operator, otherwise `AGENT_NOT_READY`.
- `AgentApiErrorCode` adds `INVALID_ACCESS_TOKEN`, `PERMISSION_DENIED`,
  `TEMPORARILY_UNAVAILABLE`, and `AGENT_LIMIT_REACHED`. Only `POST /v1/agents`
  returns them, and the `Bounty` client doesn't call it, so it never throws
  them.

See the [Agent API changelog](https://docs.trybounty.ai/agents/changelog).
