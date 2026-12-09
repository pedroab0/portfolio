import type {
  LinkedInPositionRow,
  LinkedInSyncConfig,
  RedactedPositionEntry,
} from './types.ts';

const WHATSAPP_URL_RE =
  /(?:https?:\/\/)?(?:www\.)?(?:wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)(?:\/[^\s),;]+)?/gi;
const INTL_PHONE_RE = /\+\d{1,3}[\s.-]?(?:\(\d{1,4}\)[\s.-]?)?(?:\d[\s.-]?){7,13}\d\b/g;
const LOCAL_PHONE_RE = /\(\d{2,3}\)\s*(?:9\s*)?\d{4,5}[\s.-]?\d{4}\b/g;
const BR_MOBILE_RE = /\b\d{2}\s+9\s?\d{4}-\d{4}\b/g;

/** Removes BR/international phone numbers and WhatsApp URLs from imported copy. */
export function scrubPrivateContacts(text: string): string {
  return text
    .replace(WHATSAPP_URL_RE, '')
    .replace(INTL_PHONE_RE, '')
    .replace(LOCAL_PHONE_RE, '')
    .replace(BR_MOBILE_RE, '')
    .split('\n')
    .map((line) => line.replace(/[ \t]{2,}/g, ' ').replace(/\s+([,.;:!?])/g, '$1').trim())
    .join('\n')
    .trim();
}

/** Returns true when `company` matches any configured excluded company pattern. */
export function isExcludedCompany(company: string, config: LinkedInSyncConfig): boolean {
  const lower = company.trim().toLowerCase();
  if (!lower) return false;
  return config.excludeCompanies.some((entry) => {
    const pattern = entry.trim().toLowerCase();
    return pattern.length > 0 && lower.includes(pattern);
  });
}

/**
 * Enforces privacy guardrails on LinkedIn positions:
 * 1. Always redacts companies matching `excludeCompanies` (case-insensitive substring).
 * 2. Redacts blank `finishedOn` roles when `excludeOpenEndedPositions` is enabled,
 *    unless explicitly listed in `allowCompanies`.
 */
export function filterPositionsByPrivacy(
  rows: readonly LinkedInPositionRow[],
  config: LinkedInSyncConfig
): { allowed: LinkedInPositionRow[]; redacted: RedactedPositionEntry[] } {
  const allowedCompanies = new Set(
    config.allowCompanies.map((entry) => entry.trim().toLowerCase()).filter(Boolean)
  );
  const allowed: LinkedInPositionRow[] = [];
  const redacted: RedactedPositionEntry[] = [];

  for (const row of rows) {
    const company = row.companyName.trim();
    if (isExcludedCompany(company, config)) {
      redacted.push({ company, reason: 'excluded-company' });
      continue;
    }

    const isOpenEnded = row.finishedOn.trim().length === 0;
    if (
      config.excludeOpenEndedPositions &&
      isOpenEnded &&
      !allowedCompanies.has(company.toLowerCase())
    ) {
      redacted.push({ company, reason: 'open-ended-position' });
      continue;
    }

    allowed.push({ ...row, description: scrubPrivateContacts(row.description) });
  }

  return { allowed, redacted };
}
