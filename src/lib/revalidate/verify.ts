import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type { VerifyWebhookAuthParams, WebhookAuthResult } from './types.ts';

const GITHUB_SIGNATURE_PREFIX = 'sha256=';
const BEARER_PREFIX = 'Bearer ';

const timingSafeStringEqual = (provided: string, expected: string): boolean => {
  const providedBuf = Buffer.from(provided, 'utf8');
  const expectedBuf = Buffer.from(expected, 'utf8');
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }
  return timingSafeEqual(providedBuf, expectedBuf);
};

const timingSafeSecretEqual = (provided: string, expected: string): boolean => {
  const a = createHash('sha256').update(provided).digest();
  const b = createHash('sha256').update(expected).digest();
  return timingSafeEqual(a, b);
};

/**
 * Verifies incoming `POST /api/revalidate` credentials using constant-time comparison.
 * Fails closed with `503` when `secret` is unset, and `401` on invalid or missing auth.
 */
export function verifyWebhookAuth(params: VerifyWebhookAuthParams): WebhookAuthResult {
  const { rawBody, signatureHeader, authHeader, secret } = params;

  if (!secret || secret.trim().length === 0) {
    return { ok: false, status: 503, reason: 'Webhook secret not configured' };
  }

  if (signatureHeader?.startsWith(GITHUB_SIGNATURE_PREFIX)) {
    const providedHex = signatureHeader.slice(GITHUB_SIGNATURE_PREFIX.length);
    const expectedHex = createHmac('sha256', secret).update(rawBody).digest('hex');

    if (timingSafeStringEqual(providedHex, expectedHex)) {
      return { ok: true, mode: 'github' };
    }
    return { ok: false, status: 401, reason: 'Invalid GitHub signature' };
  }

  if (authHeader?.startsWith(BEARER_PREFIX)) {
    const token = authHeader.slice(BEARER_PREFIX.length);
    if (timingSafeSecretEqual(token, secret)) {
      return { ok: true, mode: 'bearer' };
    }
    return { ok: false, status: 401, reason: 'Invalid bearer token' };
  }

  return { ok: false, status: 401, reason: 'Missing authentication' };
}
