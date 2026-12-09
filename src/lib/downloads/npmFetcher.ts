import { DOWNLOADS_FETCH_TIMEOUT_MS, DOWNLOADS_REVALIDATE_SECONDS } from './constants.ts';
import { buildYearlyRanges } from './dateRanges.ts';

/** Fetches cumulative all-time npm download counts for a package since `createdIso`. */
export async function fetchNpmAllTime(pkgName: string, createdIso: string): Promise<number | null> {
  try {
    const ranges = buildYearlyRanges(createdIso, new Date());
    if (ranges.length === 0) return null;

    const encoded = encodeURIComponent(pkgName);
    const results = await Promise.all(
      ranges.map(async ({ start, end }, index) => {
        const isHistoricalChunk = index < ranges.length - 1;
        const res = await fetch(
          `https://api.npmjs.org/downloads/range/${start}:${end}/${encoded}`,
          {
            headers: { Accept: 'application/json' },
            signal: AbortSignal.timeout(DOWNLOADS_FETCH_TIMEOUT_MS),
            next: {
              revalidate: isHistoricalChunk ? false : DOWNLOADS_REVALIDATE_SECONDS,
              tags: ['downloads', `downloads-npm-${pkgName}`],
            },
          }
        );
        if (!res.ok) {
          console.warn(`[downloads] npm returned ${res.status} for ${pkgName} (${start}:${end})`);
          return null;
        }
        const payload = (await res.json()) as {
          downloads?: Array<{ downloads?: unknown }>;
        } | null;
        if (!payload || !Array.isArray(payload.downloads)) return null;
        return payload.downloads.reduce((sum, day) => {
          const n = day?.downloads;
          return sum + (typeof n === 'number' && Number.isFinite(n) && n >= 0 ? n : 0);
        }, 0);
      })
    );

    if (results.some((val) => val === null)) return null;
    return results.reduce<number>((sum, val) => sum + (val ?? 0), 0);
  } catch (err) {
    console.warn(`[downloads] npm fetch failed for ${pkgName}:`, err);
    return null;
  }
}
