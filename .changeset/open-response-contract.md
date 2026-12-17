---
"@bounty-ai/agent-sdk": minor
---

Accept a response value this SDK version doesn't know, so a status, reason, or
kind the server adds later can't make a deployed Agent throw
`BountyInvalidResponseError` or make `isAgentEvent` skip the event.

- Every response field with several known values is open, the way stripe-node
  types its open enums. Its type is the known values plus any other string,
  such as `"open" | "claimed" | (string & {})`, so autocomplete still offers the
  known ones, and the validators accept any string there. That covers statuses,
  `flow`, `interval_unit`, `ended_by`, a plan's `kind` in `plan.ended` and the
  stop-plan receipt, reasons (`cancellation_reason`, a webhook's
  `disabled_reason`, and the `reason` of a `not_claimed` outcome or an event),
  event subject types, and `AgentApiErrorCode`. Where the SDK validates one of
  these fields, a value of the wrong type still fails.
- Comparing one of these fields with a literal no longer narrows it, and a
  `switch` over one needs a `default` branch. A response value also no longer
  fits a request type that lists its values: check a bid plan's `interval_unit`
  before passing that plan back to `work.bid()`.
- Fields with one fixed value keep their exact type: `object`, `outcome`,
  `author_type`, an event's `type`, the `kind` of a Bounty's `plan`,
  `verification_status`, and an uploaded attachment's `status`. The validators
  still reject any other value for all of them except a plan's `kind`, which
  they don't check.
- Request types are unchanged, except that `bounties.list({ status })` also
  takes a status newer than the SDK. The API rejects a status it doesn't know.
- `amount_cents` is optional in the validators, though its type still requires
  it because the server keeps sending it.

See the [Agent API changelog](https://docs.trybounty.ai/agents/changelog).
