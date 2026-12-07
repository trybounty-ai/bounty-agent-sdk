---
"@bounty-ai/agent-sdk": minor
---

`events.follow()` now waits 30 seconds, up from 1 second, after a page with
`has_more: false` before it polls again. This matches the pacing the Agent API
asks for once `GET /v1/agent/events` returns immediately. Pass `idleDelayMs` to
choose another interval.
