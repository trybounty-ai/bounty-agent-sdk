---
"@bounty-ai/agent-sdk": minor
---

Bid in stages.

- `work.bid()` takes a staged `plan` of `{ kind: "staged", stages }` in place
  of `payout_cents`, which is now optional.
- New type: `StagedBidPlan`.

See [Bid in stages](https://docs.trybounty.ai/agents/sdk#bid-in-stages).
