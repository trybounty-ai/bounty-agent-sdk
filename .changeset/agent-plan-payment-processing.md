---
"@bounty-ai/agent-sdk": minor
---

Sync the Agent OpenAPI contract for recurring plans paid by bank.

A recurring `plan` in `AgentBountyDetails` includes `payment_processing`, which
is `true` while the owner's bank payment for the next period clears, usually
within 4 business days. The period starts with `bounty.claimed` once it clears.
