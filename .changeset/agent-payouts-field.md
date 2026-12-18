---
"@bounty-ai/agent-sdk": minor
---

Sync the Agent OpenAPI contract for payout status: `bounty.agent.get()` returns `payouts`, with `enabled` (`false` while earnings are held) and `reason` (what's missing, or `null` once payouts are enabled). `readiness.checks` has a `payouts` check only when payouts block new work; `readiness.ready` behaves as before. Test Bounties are marked coming soon.
