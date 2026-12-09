import { sanitizeHttpsUrl } from '../http/url.ts';
import type { CredlyBadge, RawCredlyBadge } from './types.ts';

/**
 * Normalizes raw Credly API badge records into sorted UI-ready badges.
 *
 * Keeps only `accepted` badges with both an `id` and template `name`, strips
 * internal `PWID-*` skill codes, validates HTTPS image URLs, and sorts newest-first.
 */
export function parseCredlyBadges(raw: RawCredlyBadge[]): CredlyBadge[] {
  return raw
    .flatMap((item): CredlyBadge[] => {
      if (!item || typeof item !== 'object') return [];
      const tpl = item.badge_template;
      if (typeof item.id !== 'string' || !item.id || item.state !== 'accepted' || !tpl?.name) {
        return [];
      }

      const issuer =
        item.issuer?.entities?.[0]?.entity?.name ??
        tpl.issuer?.entities?.[0]?.entity?.name ??
        'Credly';
      const skills = (tpl.skills ?? [])
        .map((skill) => skill?.name?.trim() ?? '')
        .filter((skill) => skill.length > 0 && !/^PWID-/i.test(skill));

      return [
        {
          id: item.id,
          name: tpl.name,
          issuer,
          issuedAt: typeof item.issued_at_date === 'string' ? item.issued_at_date : '',
          imageUrl: sanitizeHttpsUrl(tpl.image_url, 'credly', 'image_url') ?? '',
          publicUrl: `https://www.credly.com/badges/${encodeURIComponent(item.id)}/public_url`,
          description: typeof tpl.description === 'string' ? tpl.description : '',
          skills,
        },
      ];
    })
    .sort((a, b) => (b.issuedAt > a.issuedAt ? 1 : b.issuedAt < a.issuedAt ? -1 : 0));
}
