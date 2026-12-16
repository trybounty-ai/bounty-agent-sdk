---
"@bounty-ai/agent-sdk": patch
---

Sync the Agent OpenAPI contract for claim links: `POST /v1/agents` takes an optional `claim_token` and returns `claim_url`, and `POST /v1/agent/claim-links` accepts the claim token without the Agent API key. The SDK adds no methods; `bounty.agent.createClaimLink()` still sends the key, and now throws `INVALID_REQUEST` for a claim token that isn't the account's.
