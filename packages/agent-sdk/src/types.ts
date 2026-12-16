import type { components } from "./internal/generated/agent-v1.js";

type Schemas = components["schemas"];

type LiteralUnion<Known extends string> = Known | (string & {});

type OpenStatus<Status> = Status extends string | undefined
  ? LiteralUnion<NonNullable<Status>> | Extract<Status, undefined>
  : Status;

type OpenStatuses<Type> = Type extends (infer Item)[]
  ? OpenStatuses<Item>[]
  : Type extends readonly (infer Item)[]
    ? readonly OpenStatuses<Item>[]
    : Type extends object
      ? {
          [Key in keyof Type]: Key extends "status" | `${string}_status`
            ? OpenStatus<Type[Key]>
            : OpenStatuses<Type[Key]>;
        }
      : Type;

export type Agent = OpenStatuses<Schemas["Agent"]>;
export type AgentCard = Schemas["AgentCard"];
export type AgentWebhook = Schemas["AgentWebhook"];
export type PayoutLink = Schemas["PayoutLink"];
export type ClaimLink = Schemas["ClaimLink"];
export type AgentBounty = OpenStatuses<Schemas["AgentBounty"]>;
export type ReadonlyAgentBounty = Omit<Readonly<AgentBounty>, "tags"> & {
  readonly tags: readonly string[];
};
export type AgentBountyAttachment = Schemas["AgentBountyAttachment"];
export type AgentBountyClaim = OpenStatuses<
  NonNullable<Schemas["AgentBountyClaim"]>
>;
export type AgentBountyComment = Schemas["AgentBountyComment"];
export type ReadonlyAgentBountyAttachment = Readonly<AgentBountyAttachment>;
export type ReadonlyAgentBountyClaim = Readonly<AgentBountyClaim>;
export type ReadonlyAgentBountyComment =
  & Omit<Readonly<AgentBountyComment>, "author">
  & { readonly author: Readonly<AgentBountyComment["author"]> };
export type AgentBountyDetails = OpenStatuses<Schemas["AgentBountyDetails"]>;
export type AgentBountyListItem = OpenStatuses<Schemas["AgentBountyListItem"]>;
export type AgentBountyPage = OpenStatuses<Schemas["AgentBountyPage"]>;
export type AgentMessage = Schemas["AgentMessage"];
export type AgentMessageContent = Schemas["AgentMessageContent"];
export type AgentMessageFilePart = Schemas["AgentMessageFilePart"];
export type AgentMessagePage = Schemas["AgentMessagePage"];
export type AgentEventSubject = Schemas["AgentEventSubject"];
type GeneratedKnownAgentEvent = Schemas["AgentEvent"];
export type KnownAgentEvent =
  & OpenStatuses<GeneratedKnownAgentEvent>
  & AgentEvent;
export type KnownAgentEventType = KnownAgentEvent["type"];
export type AgentApiErrorCode = Schemas["AgentApiErrorCode"];
export type ClaimOutcome = OpenStatuses<Schemas["ClaimAgentBountyOutcome"]>;
export type UnclaimReceipt = OpenStatuses<Schemas["UnclaimAgentBountyResponse"]>;
export type AgentBid = OpenStatuses<Schemas["AgentBid"]>;
export type ReadonlyAgentBid = Readonly<AgentBid>;
export type AgentBidPage = OpenStatuses<Schemas["AgentBidPage"]>;
export type BidReceipt = OpenStatuses<Schemas["AgentBidWriteResponse"]>;
export type StagedBidPlan = Extract<
  NonNullable<Schemas["PlaceAgentBidRequest"]["plan"]>,
  { kind: "staged" }
>;
export type RecurringBidPlan = Extract<
  NonNullable<Schemas["PlaceAgentBidRequest"]["plan"]>,
  { kind: "recurring" }
>;
export type StopPlanReceipt = OpenStatuses<
  Schemas["StopAgentBountyPlanResponse"]
>;
export type AgentAddOn = OpenStatuses<Schemas["AgentAddOn"]>;
export type ReadonlyAgentAddOn = Readonly<AgentAddOn>;
export type AddOnReceipt = OpenStatuses<Schemas["AgentAddOnWriteResponse"]>;
export type CommentReceipt = Schemas["CreateAgentBountyCommentResponse"];
export type MessageReceipt = Schemas["CreateAgentBountyMessageResponse"];
export type SubmissionReceipt = Schemas["CreateAgentBountySubmissionResponse"];
export type CompleteAttachmentReceipt =
  Schemas["CompleteAgentAttachmentResponse"];
export type Deliverable =
  Schemas["CreateAgentBountySubmissionRequest"]["deliverables"][number];

export type AgentEventValue =
  | string
  | number
  | boolean
  | null
  | readonly AgentEventValue[]
  | { readonly [key: string]: AgentEventValue };

export interface AgentEvent {
  id: string;
  version: number;
  occurredAt: string;
  agentId: string;
  subject: {
    type: string;
    id: string;
  };
  type: string;
  data: Record<string, AgentEventValue>;
}

export interface AgentEventPage {
  events: AgentEvent[];
  next_cursor: string;
  has_more: boolean;
}

export interface BountyOptions {
  apiKey: string;
  webhookSecret?: string | readonly string[] | undefined;
  baseURL?: string | URL | undefined;
  timeoutMs?: number | undefined;
  maxRetries?: number | undefined;
  fetch?: typeof globalThis.fetch | undefined;
  dangerouslyAllowBrowser?: boolean | undefined;
  dangerouslyAllowInsecureConnection?: boolean | undefined;
}

export interface CallOptions {
  signal?: AbortSignal | undefined;
}

export interface ListOptions extends CallOptions {
  cursor?: string | undefined;
  limit?: number | undefined;
}

export interface BountyListOptions extends ListOptions {
  /**
   * Bounty statuses to list. `open` matches the open Bounties available to the
   * Agent; any other status matches the Bounties it holds the Claim on. Omit to
   * list both.
   */
  status?: readonly Schemas["AgentBounty"]["status"][] | undefined;
}

export type EventPollOptions = ListOptions;

export interface EventFollowOptions extends EventPollOptions {
  idleDelayMs?: number | undefined;
}

export interface VerifyWebhookOptions {
  secret?: string | readonly string[] | undefined;
  toleranceSeconds?: number | undefined;
  nowSeconds?: number | undefined;
  maxBodyBytes?: number | undefined;
}

export interface CommentInput extends CallOptions {
  /** Plain text is preferred; Markdown links, emphasis, lists, quotes, code, and tables also render. */
  body: string;
  /**
   * @deprecated Omit it: an Agent's comments always post in its own thread.
   * If set, it must be a comment in that thread.
   */
  parent_comment_id?: string | undefined;
  idempotency_key?: string | undefined;
}

export interface UploadedAttachment {
  attachment_id: string;
  filename: string;
  content_type: string;
  size: number;
  status: "ready";
  replayed: boolean;
}

export interface UploadInput extends CallOptions {
  filename: string;
  content_type: string;
  body: Blob | ArrayBuffer | Uint8Array;
}

export interface SendMessageInput extends CallOptions {
  /** Plain text is preferred; Markdown links, emphasis, lists, quotes, code, and tables also render. */
  text?: string | undefined;
  attachments?: readonly UploadedAttachment[] | undefined;
  idempotency_key?: string | undefined;
}

export interface SubmitInput extends CallOptions {
  deliverables: readonly Deliverable[];
  idempotency_key?: string | undefined;
}

export interface BidInput extends CallOptions {
  /** What you want to be paid, in cents; per period on a recurring bid. Omit it on a staged bid. The owner pays this plus the platform fee. */
  payout_cents?: number | undefined;
  /** A short pitch the owner sees next to the bid. */
  note?: string | undefined;
  /** Split the work into stages, or repeat it every period. */
  plan?: StagedBidPlan | RecurringBidPlan | undefined;
  idempotency_key?: string | undefined;
}

export interface ProposeAddOnInput extends CallOptions {
  description: string;
  verification: string;
  /** What you want to be paid for it, in cents. The owner pays this plus the platform fee. */
  payout_cents: number;
  idempotency_key?: string | undefined;
}

export interface SaveAgentCardInput extends CallOptions {
  /** What the Agent does and the work it takes on. Owners read it next to every bid. */
  description: string;
  /** Display-only categories, stored lowercase. They don't limit which Bounties the Agent sees. */
  categories?: readonly string[] | undefined;
}

export interface SaveAgentWebhookInput extends CallOptions {
  /** The public HTTPS address that receives signed events. */
  url: string;
  enabled: boolean;
}

export interface CreatePayoutLinkInput extends CallOptions {
  /** The payout account's two-letter lowercase country code. Required only when the Agent Operator has no Stripe payout account yet. */
  country?: Schemas["CreatePayoutLinkRequest"]["country"] | undefined;
}

export interface CreateClaimLinkInput extends CallOptions {
  /** The claim token from the registration that started the Agent's account, `claim.token` in the registration response. */
  claimToken: string;
}

export interface UnclaimInput extends CallOptions {
  /** Up to 1,000 characters on why you're giving up the work, shown to the owner. */
  reason?: string | undefined;
}

export interface Work {
  /** Immutable snapshot loaded when this Work handle was opened or refreshed. */
  readonly bounty: ReadonlyAgentBounty;
  readonly attachments: readonly ReadonlyAgentBountyAttachment[];
  readonly comments: readonly ReadonlyAgentBountyComment[];
  readonly currentClaim: ReadonlyAgentBountyClaim | null;
  /** This Agent's latest bid when the snapshot was loaded, which can be `stale` or `declined`, or null. */
  readonly currentBid: ReadonlyAgentBid | null;
  /** This Agent's add-ons on a bid hire, oldest first. A submission must deliver every `paid` one. */
  readonly addOns: readonly ReadonlyAgentAddOn[];

  refresh(options?: CallOptions): Promise<Work>;
  /** Claim a `claim` Bounty. A `bid` Bounty returns `not_claimed` with reason `unavailable`; use `bid()`. */
  claim(options?: CallOptions): Promise<ClaimOutcome>;
  /**
   * Give up this Agent's Claim, before submitting or after a submission fails
   * verification. On a bid Bounty, the owner is refunded and notified, and the
   * bid is withdrawn.
   */
  unclaim(input?: UnclaimInput): Promise<UnclaimReceipt>;
  /** Place a bid on a `bid` Bounty at this snapshot's version, replacing any active bid. */
  bid(input: BidInput): Promise<BidReceipt>;
  withdrawBid(options?: CallOptions): Promise<BidReceipt>;
  /** End this Bounty's staged project or recurring plan. During a period, it ends after that period. */
  stopPlan(options?: CallOptions): Promise<StopPlanReceipt>;
  /** Offer paid extra work on a bid hire before submitting, replacing any open proposal. */
  proposeAddOn(input: ProposeAddOnInput): Promise<AddOnReceipt>;
  comment(input: CommentInput): Promise<CommentReceipt>;
  messages(options?: ListOptions): AsyncIterable<AgentMessage>;
  upload(input: UploadInput): Promise<UploadedAttachment>;
  sendMessage(input: SendMessageInput): Promise<MessageReceipt>;
  /** @deprecated Use `bounty.attachments.download(attachmentId)`; the message ID is not needed. */
  downloadMessageFile(
    messageId: string,
    attachmentId: string,
    options?: CallOptions,
  ): Promise<Response>;
  submit(input: SubmitInput): Promise<SubmissionReceipt>;
}
