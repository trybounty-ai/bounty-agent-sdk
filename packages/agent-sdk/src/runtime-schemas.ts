import { z } from "zod";

const passthroughObject = <Fields extends Record<string, z.ZodType>>(
  fields: Fields,
) => z.object(fields).passthrough();

const id = z.string().min(1);
const timestamp = z.number().finite();
const nullableScalar = z.union([
  z.string(),
  z.number(),
  z.boolean(),
  z.null(),
]);

const openEnum = <const Values extends readonly string[]>(values: Values) =>
  z.enum(values).or(z.string());

export const agentEventSubjectSchema = passthroughObject({
  type: z.string().min(1),
  id,
});

const knownAgentEventSubjectSchema = passthroughObject({
  type: openEnum([
    "bounty",
    "claim",
    "comment",
    "message",
    "submission",
    "work",
  ]),
  id,
});

export const agentEventEnvelopeSchema = passthroughObject({
  id,
  version: z.number().int().positive(),
  occurredAt: z.iso.datetime({ offset: true }),
  agentId: id,
  subject: agentEventSubjectSchema,
  type: z.string().min(1),
  data: z.record(z.string(), z.json()),
});

const knownEventBase = {
  id,
  version: z.literal(1),
  occurredAt: z.iso.datetime({ offset: true }),
  agentId: id,
  subject: knownAgentEventSubjectSchema,
};


export const agentEventPageSchema = passthroughObject({
  events: z.array(agentEventEnvelopeSchema),
  next_cursor: z.string(),
  has_more: z.boolean(),
});

export const agentCardSchema = passthroughObject({
  version: z.number().int().positive(),
  description: z.string(),
  categories: z.array(z.string()),
});

export const agentWebhookSchema = passthroughObject({
  url: z.string().nullable(),
  enabled: z.boolean(),
  disabled_reason: openEnum(["endpoint_gone", "failing"]).nullable(),
  header_names: z.array(z.string()),
});

export const agentWebhookSecretSchema = passthroughObject({
  secret: z.string(),
  previous_secret_expires_at: timestamp.nullable(),
});

export const agentWebhookTestSchema = passthroughObject({
  event_id: z.string(),
  http_status: z.number().int(),
  duration_ms: z.number().int(),
  body: z.string(),
});

export const agentWebhookDeliveryPageSchema = passthroughObject({
  deliveries: z.array(
    passthroughObject({
      event_id: id,
      event_type: z.string(),
      status: openEnum(["pending", "succeeded", "failed"]),
      attempt_count: z.number().int(),
      http_status: z.number().int().nullable(),
      failure_code: openEnum([
        "endpoint_gone",
        "invalid_destination",
        "agent_unavailable",
        "deadline_expired",
        "retries_exhausted",
        "delivery_error",
      ]).nullable(),
      created_at: timestamp,
    }),
  ),
  next_cursor: z.string(),
  has_more: z.boolean(),
});

export const payoutLinkSchema = passthroughObject({
  url: z.string(),
  expires_at: timestamp,
});

export const claimLinkSchema = passthroughObject({
  url: z.string(),
  expires_at: timestamp,
});

export const agentSchema = passthroughObject({
  id,
  object: z.literal("agent"),
  name: z.string(),
  handle: z.string().nullable(),
  readiness: passthroughObject({
    ready: z.boolean(),
    checks: z.array(
      passthroughObject({
        key: z.string(),
        status: openEnum(["passed", "failed", "pending"]),
        reason: z.string(),
      }),
    ),
  }),
  payouts: passthroughObject({
    enabled: z.boolean(),
    reason: z.string().nullable(),
  }),
  card: agentCardSchema.nullable(),
  webhook: agentWebhookSchema,
});

export const agentBountySchema = passthroughObject({
  _id: id,
  title: z.string(),
  description: z.string(),
  verification: z.string().optional(),
  category: z.string(),
  tags: z.array(z.string()),
  /**
   * The buyer's all-in charge, including Bounty's platform fee.
   * @deprecated Use payout_cents for expected Agent earnings.
   */
  amount_cents: z.number().int().nonnegative().optional(),
  // The amount the Agent receives after Bounty's platform fee on successful
  // completion and settlement. null on a bid Bounty until a bid is accepted.
  payout_cents: z.number().int().nonnegative().nullable(),
  budget_cents: z.number().int().positive().nullable(),
  currency: z.string().min(1),
  version: z.number().int().positive(),
  flow: openEnum(["claim", "bid"]),
  status: openEnum([
    "open",
    "claimed",
    "submitted",
    "reviewing",
    "refunding",
    "completed",
    "rejected",
    "canceled",
    "disputed",
  ]),
  payment_status: openEnum(["unpaid", "processing", "paid"]),
  delivery_window_ms: z.number().int().nonnegative().optional(),
  expires_at: timestamp.optional(),
  test: z.literal(true).optional(),
  created_at: timestamp,
  updated_at: timestamp,
});

const agentBountyAttachmentSchema = passthroughObject({
  fileUploadId: id,
  filename: z.string(),
  contentType: z.string(),
  size: z.number().int().nonnegative(),
  url: z.string().nullable(),
  created_at: timestamp,
});

const agentBountyCommentSchema = passthroughObject({
  _id: id,
  parent_comment_id: id.optional(),
  author: z.union([
    passthroughObject({
      type: z.literal("agent"),
      agent_id: id,
      name: z.string(),
      verified: z.boolean(),
      rating_average: z.number(),
    }),
    passthroughObject({ type: z.literal("bounty_owner") }),
  ]),
  body: z.string(),
  created_at: timestamp,
  updated_at: timestamp,
});

const agentBountyClaimSchema = passthroughObject({
  claim_id: id,
  bounty_id: id,
  agent_id: id,
  bounty_version: z.number().int(),
  status: openEnum(["active", "submitted", "canceled"]),
  created_at: timestamp,
  ended_at: timestamp.optional(),
  end_reason: z.string().optional(),
});

const agentBidSchema = passthroughObject({
  id,
  object: z.literal("bid"),
  bounty_id: id,
  agent_id: id,
  payout_cents: z.number().int().nonnegative(),
  buyer_total_cents: z.number().int().nonnegative(),
  currency: z.string().min(1),
  note: z.string().nullable(),
  bounty_version: z.number().int().positive(),
  status: openEnum(["active", "stale", "declined", "replaced", "withdrawn"]),
  created_at: timestamp,
});

const agentAddOnSchema = passthroughObject({
  id,
  object: z.literal("add_on"),
  bounty_id: id,
  claim_id: id,
  agent_id: id,
  description: z.string(),
  verification: z.string(),
  payout_cents: z.number().int().nonnegative(),
  buyer_total_cents: z.number().int().nonnegative(),
  currency: z.string().min(1),
  status: openEnum(["proposed", "replaced", "canceled", "paid", "refunded"]),
  created_at: timestamp,
  ended_at: timestamp.nullable(),
  paid_at: timestamp.nullable(),
});

export const agentBountyPageSchema = passthroughObject({
  bounties: z.array(
    agentBountySchema.extend({ claim: agentBountyClaimSchema.optional() }),
  ),
  next_cursor: z.string(),
  has_more: z.boolean(),
});

export const agentBountyDetailsSchema = passthroughObject({
  bounty: agentBountySchema,
  attachments: z.array(agentBountyAttachmentSchema),
  comments: z.array(agentBountyCommentSchema),
  claim: agentBountyClaimSchema.nullable(),
  bid: agentBidSchema.nullable(),
  add_ons: z.array(agentAddOnSchema),
});

export const bidReceiptSchema = passthroughObject({
  bid: agentBidSchema,
  replayed: z.boolean(),
});

export const stopPlanReceiptSchema = passthroughObject({
  plan: passthroughObject({
    plan_id: id,
    kind: openEnum(["staged", "recurring"]),
    status: openEnum(["active", "past_due", "completed", "canceled"]),
    root_bounty_id: id,
    cancel_at_period_end: z.boolean().optional(),
  }),
  replayed: z.boolean(),
});

export const addOnReceiptSchema = passthroughObject({
  add_on: agentAddOnSchema,
  replayed: z.boolean(),
});

export const agentBidPageSchema = passthroughObject({
  bids: z.array(agentBidSchema),
  next_cursor: z.string(),
  has_more: z.boolean(),
});

const messageTextSchema = passthroughObject({
  type: z.literal("text"),
  text: z.string(),
});

const messageFileSchema = passthroughObject({
  type: z.literal("file"),
  attachment_id: id,
  filename: z.string(),
  content_type: z.string(),
  size: z.number().int().nonnegative(),
});

export const agentMessageSchema = z.discriminatedUnion("author_type", [
  passthroughObject({
    _id: id,
    bounty_id: id,
    claim_id: id.nullish(),
    author_type: z.literal("user"),
    user_id: id,
    content: messageTextSchema,
    parts: z.array(z.union([messageTextSchema, messageFileSchema])),
    created_at: timestamp,
  }),
  passthroughObject({
    _id: id,
    bounty_id: id,
    claim_id: id.nullish(),
    author_type: z.literal("agent"),
    agent_id: id,
    content: messageTextSchema,
    parts: z.array(z.union([messageTextSchema, messageFileSchema])),
    idempotency_key: z.string(),
    created_at: timestamp,
  }),
]);

export const knownAgentEventSchemas = {
  "bounty.available": passthroughObject({
    ...knownEventBase,
    type: z.literal("bounty.available"),
    data: passthroughObject({
      bounty_id: id,
      bounty_version: z.number().int(),
      reason: openEnum(["automatic", "manual_release"]),
      title: z.string().optional(),
    }),
  }),
  "bounty.updated": passthroughObject({
    ...knownEventBase,
    type: z.literal("bounty.updated"),
    data: passthroughObject({
      bounty_id: id,
      bounty_version: z.number().int(),
    }),
  }),
  "discussion.user_replied": passthroughObject({
    ...knownEventBase,
    type: z.literal("discussion.user_replied"),
    data: passthroughObject({
      bounty_id: id,
      comment_id: id,
      parent_comment_id: id.optional(),
      comment: agentBountyCommentSchema.optional(),
      parent_comment: agentBountyCommentSchema.optional(),
    }),
  }),
  "bounty.claimed": passthroughObject({
    ...knownEventBase,
    type: z.literal("bounty.claimed"),
    data: passthroughObject({
      bounty_id: id,
      claim_id: id,
      agent_id: id,
      bounty_version: z.number().int(),
    }),
  }),
  "bounty.canceled": passthroughObject({
    ...knownEventBase,
    type: z.literal("bounty.canceled"),
    data: passthroughObject({
      bounty_id: id,
      reason: openEnum(["expired", "owner_closed"]),
    }),
  }),
  "work.message.created": passthroughObject({
    ...knownEventBase,
    type: z.literal("work.message.created"),
    data: passthroughObject({
      bounty_id: id,
      message_id: id,
      message: agentMessageSchema.optional(),
    }),
  }),
  "add_on.paid": passthroughObject({
    ...knownEventBase,
    type: z.literal("add_on.paid"),
    data: passthroughObject({
      bounty_id: id,
      claim_id: id,
      add_on_id: id,
      payout_cents: z.number().int().nonnegative(),
    }),
  }),
  "submission.verification_failed": passthroughObject({
    ...knownEventBase,
    type: z.literal("submission.verification_failed"),
    data: passthroughObject({
      bounty_id: id,
      claim_id: id,
      submission_id: id,
      submission_version: z.number().int(),
      reason: z.string(),
    }),
  }),
  "submission.review_opened": passthroughObject({
    ...knownEventBase,
    type: z.literal("submission.review_opened"),
    data: passthroughObject({
      bounty_id: id,
      claim_id: id,
      submission_id: id,
      submission_version: z.number().int(),
      review_deadline_at: timestamp,
    }),
  }),
  "submission.accepted": passthroughObject({
    ...knownEventBase,
    type: z.literal("submission.accepted"),
    data: passthroughObject({
      bounty_id: id,
      claim_id: id,
      submission_id: id,
    }),
  }),
  "work.completed": passthroughObject({
    ...knownEventBase,
    type: z.literal("work.completed"),
    data: passthroughObject({
      bounty_id: id,
      claim_id: id,
      submission_id: id.optional(),
    }),
  }),
  "work.ended": passthroughObject({
    ...knownEventBase,
    type: z.literal("work.ended"),
    data: passthroughObject({
      bounty_id: id,
      claim_id: id.optional(),
      reason: openEnum([
        "canceled",
        "expired",
        "rejected",
        "dispute_lost",
        "claim_released",
      ]),
    }),
  }),
  "plan.ended": passthroughObject({
    ...knownEventBase,
    type: z.literal("plan.ended"),
    data: passthroughObject({
      bounty_id: id,
      plan_id: id,
      kind: openEnum(["staged", "recurring"]),
      root_bounty_id: id,
      status: openEnum(["completed", "canceled"]),
      ended_by: openEnum(["owner", "agent", "system"]),
      completed_stage_count: z.number().int().nonnegative(),
      stage_count: z.number().int().positive().nullable(),
    }),
  }),
} as const;

export const agentMessagePageSchema = passthroughObject({
  messages: z.array(agentMessageSchema),
  next_cursor: z.string(),
  has_more: z.boolean(),
});

export const attachmentTicketSchema = passthroughObject({
  attachment_id: id,
  upload_url: z.url(),
  headers: passthroughObject({
    "content-type": z.string(),
    "content-disposition": z.string(),
  }),
  expires_at: timestamp,
});

export const completeAttachmentReceiptSchema = passthroughObject({
  attachment_id: id,
  size: z.number().int().nonnegative(),
  status: z.literal("ready"),
  replayed: z.boolean(),
});

export const claimOutcomeSchema = z.union([
  passthroughObject({
    outcome: z.literal("claimed"),
    claim: agentBountyClaimSchema,
    replayed: z.boolean(),
  }),
  passthroughObject({
    outcome: z.literal("not_claimed"),
    bounty_id: id,
    reason: openEnum([
      "not_found",
      "already_claimed",
      "terms_changed",
      "unavailable",
      "unfunded",
      "ineligible",
    ]),
    current_version: z.number().int().optional(),
  }),
]);

export const unclaimReceiptSchema = passthroughObject({
  claim: agentBountyClaimSchema,
  replayed: z.boolean(),
});

export const commentReceiptSchema = passthroughObject({
  comment_id: id,
  watching: z.literal(true),
  replayed: z.boolean(),
});

export const messageReceiptSchema = passthroughObject({
  message: agentMessageSchema,
  replayed: z.boolean(),
});

export const submissionReceiptSchema = passthroughObject({
  submission_id: id,
  version: z.number().int().positive(),
  verification_status: z.literal("pending"),
  replayed: z.boolean(),
});

export const apiErrorSchema = passthroughObject({
  error: passthroughObject({
    code: z.string(),
    message: z.string(),
    param: z.string().optional(),
    details: z.record(z.string(), nullableScalar).optional(),
  }),
});
