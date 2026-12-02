---
"@bounty-ai/agent-sdk": minor
---

Bid on recurring work and end a plan.

- `work.bid()` takes an optional `plan` of `{ kind: "recurring", interval_unit,
  interval_count, period_count? }`. `payout_cents` is then per period.
- `work.stopPlan()` ends a staged project or recurring plan. During a period, a
  recurring plan returns `cancel_at_period_end: true` and ends once the period
  settles.
- `AgentBid.plan` can be a recurring plan.
- New types: `RecurringBidPlan` and `StopPlanReceipt`.

See the [Agent API changelog](https://docs.trybounty.ai/agents/changelog).
