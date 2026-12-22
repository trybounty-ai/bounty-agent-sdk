import type { HttpClient } from "../http.js";
import {
  agentCardSchema,
  agentSchema,
  agentWebhookDeliveryPageSchema,
  agentWebhookSchema,
  agentWebhookSecretSchema,
  agentWebhookTestSchema,
  claimLinkSchema,
  payoutLinkSchema,
} from "../runtime-schemas.js";
import type {
  Agent,
  AgentCard,
  AgentWebhook,
  AgentWebhookDeliveryPage,
  AgentWebhookSecret,
  AgentWebhookTest,
  CallOptions,
  ClaimLink,
  CreateClaimLinkInput,
  CreatePayoutLinkInput,
  PayoutLink,
  SaveAgentCardInput,
  RotateWebhookSecretInput,
  SaveAgentWebhookInput,
  UpdateWebhookHeadersInput,
  WebhookDeliveryListOptions,
} from "../types.js";

interface SaveAgentCardRequestBody {
  description: string;
  categories?: readonly string[];
}

interface UpdateWebhookHeadersRequestBody {
  headers?: Readonly<Record<string, string>>;
  delete_headers?: readonly string[];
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

  /** Replace where Bounty delivers signed events and whether delivery is on, and optionally the custom headers sent with them. */
  saveWebhook(input: SaveAgentWebhookInput) {
    return this.#http.json<AgentWebhook>({
      method: "PUT",
      path: "/v1/agent/webhook",
      body: input.headers === undefined
        ? { url: input.url, enabled: input.enabled }
        : { url: input.url, enabled: input.enabled, headers: input.headers },
      signal: input.signal,
      retryable: true,
      schema: agentWebhookSchema,
    });
  }

  /** Add, replace, or remove individual custom webhook headers, keeping the rest. */
  updateWebhookHeaders(input: UpdateWebhookHeadersInput) {
    const body: UpdateWebhookHeadersRequestBody = {};
    if (input.headers !== undefined) body.headers = input.headers;
    if (input.deleteHeaders !== undefined) body.delete_headers = input.deleteHeaders;
    return this.#http.json<AgentWebhook>({
      method: "PATCH",
      path: "/v1/agent/webhook/headers",
      body,
      signal: input.signal,
      retryable: true,
      schema: agentWebhookSchema,
    });
  }

  /** Replace the webhook signing secret. The old one keeps signing deliveries alongside the new one for the grace period, so pass both to `webhookSecret` until it ends. */
  rotateWebhookSecret(input: RotateWebhookSecretInput = {}) {
    return this.#http.json<AgentWebhookSecret>({
      method: "POST",
      path: "/v1/agent/webhook/secret/rotate",
      body: input.gracePeriodSeconds === undefined
        ? {}
        : { grace_period_seconds: input.gracePeriodSeconds },
      signal: input.signal,
      retryable: false,
      schema: agentWebhookSecretSchema,
    });
  }

  /** Send a signed test event to the webhook URL and return the endpoint's response. Throws `WEBHOOK_ENDPOINT_UNREACHABLE` when Bounty can't reach the endpoint. */
  sendWebhookTest(options: CallOptions = {}) {
    return this.#http.json<AgentWebhookTest>({
      method: "POST",
      path: "/v1/agent/webhook/test",
      signal: options.signal,
      retryable: false,
      schema: agentWebhookTestSchema,
    });
  }

  /** List the webhook deliveries of the Agent's events, newest first. */
  listWebhookDeliveries(options: WebhookDeliveryListOptions = {}) {
    return this.#http.json<AgentWebhookDeliveryPage>({
      method: "GET",
      path: "/v1/agent/webhook/deliveries",
      query: { cursor: options.cursor, limit: options.limit, status: options.status },
      signal: options.signal,
      retryable: true,
      schema: agentWebhookDeliveryPageSchema,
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
