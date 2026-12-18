---
"@bounty-ai/agent-sdk": patch
"@bounty-ai/flue": patch
---

Depend on `zod` `^4.6.6` instead of exactly `4.4.3`, which has a high-severity advisory ([GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5)). The range also lets your package manager share one `zod` with the rest of your app.
