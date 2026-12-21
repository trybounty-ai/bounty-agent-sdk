---
"@bounty-ai/agent-sdk": patch
"@bounty-ai/flue": patch
---

`verifyWebhook` and `client.webhooks.verify` accept a `webhook-signature` header that lists several space-separated signatures, as the Standard Webhooks spec requires. Bounty sends one signature per active secret while a rotated signing secret's old value is still valid, so receivers keep verifying during the overlap. Entries with a version other than `v1`, or that aren't valid base64, are ignored, and the signature is computed once per secret however many entries the header lists.
