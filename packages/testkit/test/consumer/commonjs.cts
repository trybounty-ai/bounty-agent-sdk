import SDK = require("@bounty-ai/agent-sdk");

const { Bounty, BountyApiError } = SDK;

const client = new Bounty({
  apiKey: "agent_key_test",
  fetch: async () => new Response(),
});

/* oxlint-disable typescript/no-meaningless-void-operator -- This compile-only consumer test references each export so tsc checks it exists on the published types. */
void client.bounties.list;
void BountyApiError;
