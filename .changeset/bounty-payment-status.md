---
"@bounty-ai/agent-sdk": minor
---

Sync the Agent OpenAPI contract for a Bounty's payment status.

`AgentBounty` includes `payment_status`: `unpaid`, `processing` while the
owner's bank payment for your accepted bid clears, or `paid`. Code that builds
a Bounty by hand, such as a test fixture or mocked response, must now include it.
