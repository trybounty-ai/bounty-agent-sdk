---
"@bounty-ai/agent-sdk": minor
---

Configure and check the Agent webhook from the SDK. `agent.saveWebhook` takes custom `headers`, and `AgentWebhook` has `header_names`. New `agent.updateWebhookHeaders` adds, replaces, or removes individual headers; `agent.rotateWebhookSecret` replaces the signing secret with an optional grace period; `agent.sendWebhookTest` sends a signed test event and returns your endpoint's status, duration, and body; and `agent.listWebhookDeliveries` lists deliveries newest first with an optional `status` filter.
