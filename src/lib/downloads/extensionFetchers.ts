import { DOWNLOADS_FETCH_TIMEOUT_MS, DOWNLOADS_REVALIDATE_SECONDS } from './constants.ts';

function toValidCount(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
    ? Math.round(value)
    : null;
}

/** Fetches the all-time download count for an extension published on Open VSX. */
export async function fetchOpenVsxDownloads(
  namespace: string,
  extension: string
): Promise<number | null> {
  try {
    const ns = encodeURIComponent(namespace);
    const ext = encodeURIComponent(extension);
    const res = await fetch(`https://open-vsx.org/api/${ns}/${ext}`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(DOWNLOADS_FETCH_TIMEOUT_MS),
      next: { revalidate: DOWNLOADS_REVALIDATE_SECONDS, tags: ['downloads', 'downloads-openvsx'] },
    });
    if (!res.ok) {
      console.warn(`[downloads] Open VSX returned ${res.status} for ${namespace}.${extension}`);
      return null;
    }
    const payload = (await res.json()) as { downloadCount?: unknown } | null;
    return toValidCount(payload?.downloadCount);
  } catch (err) {
    console.warn(`[downloads] Open VSX fetch failed for ${namespace}.${extension}:`, err);
    return null;
  }
}

/** Fetches the all-time download/install count from the Visual Studio Code Marketplace API. */
export async function fetchVsCodeMarketplaceDownloads(extensionId: string): Promise<number | null> {
  try {
    const res = await fetch(
      'https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json;api-version=7.1-preview.1',
        },
        body: JSON.stringify({
          filters: [{ criteria: [{ filterType: 7, value: extensionId }] }],
          flags: 914,
        }),
        signal: AbortSignal.timeout(DOWNLOADS_FETCH_TIMEOUT_MS),
        next: { revalidate: DOWNLOADS_REVALIDATE_SECONDS, tags: ['downloads', 'downloads-vscode'] },
      }
    );
    if (!res.ok) {
      console.warn(`[downloads] VS Code Marketplace returned ${res.status} for ${extensionId}`);
      return null;
    }
    const payload = (await res.json()) as {
      results?: Array<{
        extensions?: Array<{
          statistics?: Array<{ statisticName?: string; value?: unknown }>;
        }>;
      }>;
    } | null;
    const stats = payload?.results?.[0]?.extensions?.[0]?.statistics ?? [];
    const dl = toValidCount(stats.find((s) => s.statisticName === 'downloadCount')?.value);
    const install = toValidCount(stats.find((s) => s.statisticName === 'install')?.value);
    if (dl !== null && dl > 0) return dl;
    if (install !== null && install > 0) return install;
    return dl ?? install;
  } catch (err) {
    console.warn(`[downloads] VS Code Marketplace fetch failed for ${extensionId}:`, err);
    return null;
  }
}
