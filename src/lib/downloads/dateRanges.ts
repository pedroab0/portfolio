import { NPM_CHUNK_DAYS } from './constants.ts';
import type { DateRange } from './types.ts';

const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Formats a `Date` instance as a UTC calendar date string (`YYYY-MM-DD`). */
export function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function parseStrictUtcDate(iso: string): Date | null {
  const match = ISO_DATE_RE.exec(iso);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return date;
}

/**
 * Splits a `[startIso, endDate]` interval into inclusive UTC windows of at most
 * {@link NPM_CHUNK_DAYS} + 1 days to stay under npm's 18-month range endpoint cap.
 */
export function buildYearlyRanges(startIso: string, endDate: Date): DateRange[] {
  const parsedStart = parseStrictUtcDate(startIso);
  if (!parsedStart || Number.isNaN(endDate.getTime())) {
    return [];
  }

  let cursor: Date = parsedStart;
  const end = new Date(
    Date.UTC(endDate.getUTCFullYear(), endDate.getUTCMonth(), endDate.getUTCDate())
  );
  const ranges: DateRange[] = [];

  while (cursor <= end) {
    const next: Date = new Date(cursor);
    next.setUTCDate(next.getUTCDate() + NPM_CHUNK_DAYS);
    const chunkEnd: Date = next < end ? next : end;
    ranges.push({ start: formatIsoDate(cursor), end: formatIsoDate(chunkEnd) });
    cursor = new Date(chunkEnd);
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  return ranges;
}
