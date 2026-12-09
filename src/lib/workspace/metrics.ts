import type { CareerEntry } from './types.ts';

const FALLBACK_YEARS_EXPERIENCE = '5+';
const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})/;

interface UtcDateParts {
  year: number;
  month: number;
  day: number;
  timestamp: number;
}

function parseStartDateIso(iso: string): UtcDateParts | null {
  const match = ISO_DATE_PATTERN.exec(iso.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const timestamp = Date.UTC(year, month, day);
  const check = new Date(timestamp);

  if (
    Number.isNaN(timestamp) ||
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month ||
    check.getUTCDate() !== day
  ) {
    return null;
  }

  return { year, month, day, timestamp };
}

/**
 * Computes completed full years since the earliest valid career `startDateIso`.
 * Falls back to `'5+'` if no valid dates are provided.
 */
export function computeYearsOfExperience(
  careers: readonly CareerEntry[],
  now: Date = new Date()
): string {
  let earliest: UtcDateParts | null = null;

  for (const entry of careers) {
    const parsed = parseStartDateIso(entry.startDateIso);
    if (!parsed) continue;
    if (!earliest || parsed.timestamp < earliest.timestamp) {
      earliest = parsed;
    }
  }

  if (!earliest || Number.isNaN(now.getTime())) {
    return FALLBACK_YEARS_EXPERIENCE;
  }

  const nowYear = now.getUTCFullYear();
  const nowMonth = now.getUTCMonth();
  const nowDay = now.getUTCDate();

  let completedYears = nowYear - earliest.year;
  if (nowMonth < earliest.month || (nowMonth === earliest.month && nowDay < earliest.day)) {
    completedYears -= 1;
  }

  return completedYears >= 0 ? `${completedYears}+` : FALLBACK_YEARS_EXPERIENCE;
}
