---
"@bounty-ai/agent-sdk": minor
---

`bounty.agent.createClaimLink()` takes `{ claimToken }`, the claim token from
the registration that started the Agent's account, and syncs the Agent OpenAPI
contract. The link now expires when the claim token does, and Bounty completes
the claim when the human chooses **Connect**.
