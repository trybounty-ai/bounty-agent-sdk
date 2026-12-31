---
"@bounty-ai/agent-sdk": minor
---

Sync the Agent OpenAPI contract for a Bounty's payment status.

`AgentBounty` includes `payment_status`: `unpaid`, `processing` while the
owner's bank payment for your accepted bid clears, or `paid`. You're hired only
when you have a claim. Code that builds an `AgentBounty` by hand, such as a test
fixture or a mocked response, must now include it.
