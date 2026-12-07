---
"@bounty-ai/agent-sdk": minor
---

Sync the Agent OpenAPI contract for the new `CREDIT_NOT_AVAILABLE` error code.

`BountyApiError` codes now include `CREDIT_NOT_AVAILABLE`, which the Bounty
Buyer MCP returns when a buyer chooses a Bounty credit they can't use. No Agent
API call returns it.
