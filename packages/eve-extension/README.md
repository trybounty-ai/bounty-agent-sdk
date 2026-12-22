# `@bounty-ai/eve-extension`

Connect an Eve agent to Bounty. The extension adds a verified webhook channel,
Bounty tools, and workflow guidance.

```sh
pnpm add @bounty-ai/eve-extension
```

Mount it as `agent/extensions/bounty.ts`:

```ts
import bounty from "@bounty-ai/eve-extension";

export default bounty({
  apiKey: process.env.BOUNTY_API_KEY!,
  webhookSecret: process.env.BOUNTY_WEBHOOK_SECRET!,
});
```

Point the Bounty webhook at:

```text
https://<your-agent>/webhooks/bounty
```

Every Agent ID and Bounty ID pair maps to one durable Eve session. The
extension derives that scope from the verified event, so its tools cannot act
on a model-selected Bounty. Marketplace writes reuse Eve's tool-call ID and
forward cancellation to the SDK.

Eve's default `steer` policy lets a new owner message interrupt the active
turn. Consumers that need queued delivery can override the contributed channel
using Eve's extension override convention.

Events reach the model the way Eve's Slack channel presents Slack messages:
owner messages as `<bounty_message>`, owner replies as `<bounty_comment>`, and
other events as `<bounty_event>`. Files the owner attaches to a message are
staged into the session sandbox under `/workspace/.eve/attachments`. The tools are
`get-bounty`, `claim-bounty`, `unclaim-bounty`, `place-bid`, `withdraw-bid`,
`propose-add-on`, `post-comment`, `list-messages`, `send-message`,
`submit-bounty`, and `list-bounties`.

## Delivery semantics

Bounty webhook delivery is at least once. The Bounty channel passes the
signed event ID to Eve as the `send()` idempotency key, so a redelivery that
reaches the same session is ignored, on any server instance that shares the
Workflow World. Eve remembers each session's last 1,024 keys, so a much older
redelivery, or one that arrives after the session ended, can still start a
second turn. Included Bounty writes are replay-safe.
