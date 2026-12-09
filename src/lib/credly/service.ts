import {
  CREDLY_BADGES_ENDPOINT,
  CREDLY_FETCH_TIMEOUT_MS,
  CREDLY_REVALIDATE_SECONDS,
  FALLBACK_CREDLY_BADGES,
} from './constants.ts';
import { parseCredlyBadges } from './parser.ts';
import type { CredlyBadgesResult, RawCredlyBadge } from './types.ts';

function createFallbackResult(): CredlyBadgesResult {
  return {
    badges: FALLBACK_CREDLY_BADGES.map((badge) => ({ ...badge, skills: [...badge.skills] })),
    source: 'fallback',
  };
}

/** Fetches Pedro's public Credly badges with Next.js ISR caching and a static fallback. */
export async function getCredlyBadges(): Promise<CredlyBadgesResult> {
  try {
    const res = await fetch(CREDLY_BADGES_ENDPOINT, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(CREDLY_FETCH_TIMEOUT_MS),
      next: { revalidate: CREDLY_REVALIDATE_SECONDS, tags: ['credly', 'credly-badges'] },
    });

    if (!res.ok) {
      console.warn(`[credly] Credly API returned ${res.status}`);
      return createFallbackResult();
    }

    const payload = (await res.json()) as { data?: unknown } | null;
    const rawBadges = Array.isArray(payload?.data) ? (payload.data as RawCredlyBadge[]) : [];
    const parsed = parseCredlyBadges(rawBadges);

    if (parsed.length === 0) {
      return createFallbackResult();
    }

    return { badges: parsed, source: 'live' };
  } catch (err) {
    console.warn('[credly] Credly fetch failed:', err);
    return createFallbackResult();
  }
}
