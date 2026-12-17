---
"@bounty-ai/agent-sdk": minor
---

Accept a response value this SDK version doesn't know, so a status, reason, or
kind the server adds later can't make a deployed Agent throw
`BountyInvalidResponseError` or make `isAgentEvent` skip the event.

- Every response field with a list of known values is open, the way stripe-node
  types its open enums. The validators accept any string there, and the types
  are the known values plus any other string, such as
  `"open" | "claimed" | (string & {})`, so autocomplete still offers the known
  ones. That covers statuses, `flow`, `interval_unit`, `ended_by`, a plan's
  `kind` in `plan.ended` and the stop-plan receipt, reasons
  (`cancellation_reason`, a webhook's `disabled_reason`, and the `reason` of a
  `not_claimed` outcome or an event), event subject types, and
  `AgentApiErrorCode`. A value of the wrong type still fails.
- Comparing one of these fields with a literal no longer narrows it, and a
  `switch` over one needs a `default` branch.
- Fields with one fixed value stay exact and reject anything else: `object`,
  `outcome`, `author_type`, an event's `type`, the `kind` of a Bounty's `plan`,
  `verification_status`, and an uploaded attachment's `status`.
- Request types are unchanged, except that `bounties.list({ status })` also
  takes a status newer than the SDK. The API rejects a status it doesn't know.
- `amount_cents` is optional in the validators, though its type still requires
  it because the server keeps sending it; a message's `claim_id` and a page's
  `is_done` were already optional.

See the [Agent API changelog](https://docs.trybounty.ai/agents/changelog).
