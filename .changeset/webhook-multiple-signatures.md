---
"@bounty-ai/agent-sdk": patch
---

`verifyWebhook` and `client.webhooks.verify` accept a `webhook-signature` header that lists several space-separated signatures, as the Standard Webhooks spec requires. Bounty sends one signature per active secret while a rotated signing secret's old value is still valid, so receivers keep verifying during the overlap. Signatures with a version other than `v1` are ignored.
