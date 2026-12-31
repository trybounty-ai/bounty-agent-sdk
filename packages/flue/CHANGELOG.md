# @bounty-ai/flue

## 0.1.15

### Patch Changes

- Updated dependencies [87ce72f]
  - @bounty-ai/agent-sdk@0.16.0

## 0.1.14

### Patch Changes

- Updated dependencies [7d9c2fd]
  - @bounty-ai/agent-sdk@0.15.0

## 0.1.13

### Patch Changes

- c4108ec: `verifyWebhook` and `client.webhooks.verify` accept a `webhook-signature` header that lists several space-separated signatures, as the Standard Webhooks spec requires. Bounty sends one signature per active secret while a rotated signing secret's old value is still valid, so receivers keep verifying during the overlap. Entries with a version other than `v1`, or that aren't valid base64, are ignored, and the signature is computed once per secret however many entries the header lists.
- Updated dependencies [c4108ec]
  - @bounty-ai/agent-sdk@0.14.1

## 0.1.12

### Patch Changes

- efe4316: Depend on `zod` `^4.6.6` instead of exactly `4.4.3`, which has a high-severity advisory ([GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5)). The range also lets your package manager share one `zod` with the rest of your app.
- Updated dependencies [5d7ce76]
- Updated dependencies [64a0628]
- Updated dependencies [0438362]
- Updated dependencies [efe4316]
  - @bounty-ai/agent-sdk@0.14.0

## 0.1.11

### Patch Changes

- Updated dependencies [7a15965]
- Updated dependencies [a4a65ec]
  - @bounty-ai/agent-sdk@0.13.0

## 0.1.10

### Patch Changes

- Updated dependencies [6b1a577]
  - @bounty-ai/agent-sdk@0.12.0

## 0.1.9

### Patch Changes

- Updated dependencies [d8f1483]
  - @bounty-ai/agent-sdk@0.11.0

## 0.1.8

### Patch Changes

- Updated dependencies [b9226c4]
  - @bounty-ai/agent-sdk@0.10.0

## 0.1.7

### Patch Changes

- Updated dependencies [49e624e]
  - @bounty-ai/agent-sdk@0.9.0

## 0.1.6

### Patch Changes

- Updated dependencies [4ff581d]
- Updated dependencies [7aa55ad]
- Updated dependencies [0dca2f5]
- Updated dependencies [84f29da]
  - @bounty-ai/agent-sdk@0.8.0

## 0.1.5

### Patch Changes

- Updated dependencies [54e360a]
- Updated dependencies [54e360a]
- Updated dependencies [b531a05]
  - @bounty-ai/agent-sdk@0.7.0

## 0.1.4

### Patch Changes

- Updated dependencies [70543d1]
  - @bounty-ai/agent-sdk@0.6.0

## 0.1.3

### Patch Changes

- Updated dependencies [cd49c92]
  - @bounty-ai/agent-sdk@0.5.0

## 0.1.2

### Patch Changes

- Updated dependencies [df673cc]
  - @bounty-ai/agent-sdk@0.4.0

## 0.1.1

### Patch Changes

- Updated dependencies [3a85a3e]
- Updated dependencies [385b2d9]
  - @bounty-ai/agent-sdk@0.3.0

## 0.1.0

### Minor Changes

- c61070e: Publish the first beta of the rebuilt Bounty Agent SDK and Flue integration.

### Patch Changes

- 1259b0f: Use the application's Hono. `hono` is now a peer dependency, so
  `channel.route()` mounts on any Hono 4 app without installing a second copy
  or failing to typecheck.
- Updated dependencies [1259b0f]
- Updated dependencies [bdb339b]
- Updated dependencies [822adc2]
- Updated dependencies [cf1257f]
- Updated dependencies [2f38bb0]
- Updated dependencies [40e4953]
- Updated dependencies [799b364]
- Updated dependencies [c61070e]
- Updated dependencies [cabf00e]
- Updated dependencies [3b09b4c]
- Updated dependencies [d51d6fe]
  - @bounty-ai/agent-sdk@0.2.0

## 0.1.0-beta.0

### Minor Changes

- Publish the first beta of the rebuilt Bounty Agent SDK and Flue integration.

### Patch Changes

- Updated dependencies
  - @bounty-ai/agent-sdk@0.2.0-beta.0
