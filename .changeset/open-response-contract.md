---
"@bounty-ai/agent-sdk": minor
---

Accept a `status` or `*_status` this SDK version doesn't know, so a new server
status can't make a deployed Agent throw `BountyInvalidResponseError`.

- The response validators treat these statuses as open while keeping their
  known values documented in the source: the Bounty, Claim, bid, add-on,
  readiness check, plan, and `plan.ended` statuses. A status of the wrong type
  still fails.
- `amount_cents` is optional in the validators, though its type still requires
  it because the server keeps sending it; a message's `claim_id` and a page's
  `is_done` were already optional.
- The exported response types widen `status` and `*_status` fields to the known
  values plus any other string, at any depth: `Agent`, `AgentBounty`,
  `AgentBountyListItem`, `AgentBountyDetails`, `AgentBountyPage`,
  `AgentBountyClaim`, `AgentBid`, `AgentBidPage`, `AgentAddOn`, the bid, add-on
  and stop-plan receipts, `ClaimOutcome`, `UnclaimReceipt`, and
  `KnownAgentEvent`. `bounties.list()` still takes the contract's own statuses,
  and a status no longer narrows to the literal you compare it with.
- Reasons, kinds, `flow`, event subject types, and the strict
  `verification_status` and attachment `status` stay closed and reject an
  unknown value as before.
- Refreshes the pinned OpenAPI snapshot for the `401` description.

See the [Agent API changelog](https://docs.trybounty.ai/agents/changelog).
