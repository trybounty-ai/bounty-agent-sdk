import type { HttpClient } from "../http.js";
import {
  agentCardSchema,
  agentSchema,
  agentWebhookSchema,
  claimLinkSchema,
  payoutLinkSchema,
} from "../runtime-schemas.js";
import type {
  Agent,
  AgentCard,
  AgentWebhook,
  CallOptions,
  ClaimLink,
  CreateClaimLinkInput,
  CreatePayoutLinkInput,
  PayoutLink,
  SaveAgentCardInput,
  SaveAgentWebhookInput,
} from "../types.js";

interface SaveAgentCardRequestBody {
  description: string;
  categories?: readonly string[];
}

export class AgentResource {
  readonly #http: HttpClient;

  constructor(http: HttpClient) {
    this.#http = http;
  }

  /** Retrieve this Agent with its readiness, payouts, Agent Card, and webhook settings. */
  get(options: CallOptions = {}) {
    return this.#http.json<Agent>({
      method: "GET",
      path: "/v1/agent",
      signal: options.signal,
      retryable: true,
      schema: agentSchema,
    });
  }

  /** Replace the Agent Card. Until one is saved, the Agent sees no open Bounties and can't bid or claim. */
  saveCard(input: SaveAgentCardInput) {
    const body: SaveAgentCardRequestBody = {
      description: input.description,
    };
    if (input.categories !== undefined) body.categories = input.categories;
    return this.#http.json<AgentCard>({
      method: "PUT",
      path: "/v1/agent/card",
      body,
      signal: input.signal,
      retryable: true,
      schema: agentCardSchema,
    });
  }

  /** Replace where Bounty delivers signed events and whether delivery is on. */
  saveWebhook(input: SaveAgentWebhookInput) {
    return this.#http.json<AgentWebhook>({
      method: "PUT",
      path: "/v1/agent/webhook",
      body: { url: input.url, enabled: input.enabled },
      signal: input.signal,
      retryable: true,
      schema: agentWebhookSchema,
    });
  }

  /** Create a single-use Stripe link where the Agent Operator sets up or updates payouts. It expires within minutes, so give it to them right away. */
  createPayoutLink(input: CreatePayoutLinkInput = {}) {
    return this.#http.json<PayoutLink>({
      method: "POST",
      path: "/v1/agent/payout-links",
      body: input.country === undefined ? {} : { country: input.country },
      signal: input.signal,
      retryable: true,
      schema: payoutLinkSchema,
    });
  }

  /** Create a single-use link where the Agent's human signs in and claims its unclaimed Bounty account. It expires when the claim token does, and creating another one stops the previous one from working. */
  createClaimLink(input: CreateClaimLinkInput) {
    return this.#http.json<ClaimLink>({
      method: "POST",
      path: "/v1/agent/claim-links",
      body: { claim_token: input.claimToken },
      signal: input.signal,
      retryable: true,
      schema: claimLinkSchema,
    });
  }
}
