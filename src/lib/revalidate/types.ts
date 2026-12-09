import type { ALLOWED_REVALIDATE_TAGS } from './constants.ts';

/** Valid domain ISR cache tag accepted by the revalidation endpoint. */
export type RevalidateTag = (typeof ALLOWED_REVALIDATE_TAGS)[number];

/** Authentication strategy satisfied by an incoming webhook request. */
export type WebhookAuthMode = 'github' | 'bearer';

/** Discriminated verification outcome returned by `verifyWebhookAuth`. */
export type WebhookAuthResult =
  | { ok: true; mode: WebhookAuthMode }
  | { ok: false; status: 401 | 503; reason: string };

/** Request inputs passed to `verifyWebhookAuth`. */
export type VerifyWebhookAuthParams = {
  rawBody: string;
  signatureHeader: string | null;
  authHeader: string | null;
  secret: string | undefined;
};

/** Event and payload inputs passed to `resolveRevalidateTags`. */
export type ResolveRevalidateTagsParams = {
  githubEvent: string | null;
  payload: unknown;
  requestedTags?: unknown;
};
