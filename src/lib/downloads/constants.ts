import type { ProjectDownloadStats } from './types.ts';

/** Next.js ISR revalidation interval for registry download requests (24 hours). */
export const DOWNLOADS_REVALIDATE_SECONDS = 86400;

/** Upper bound in milliseconds before aborting an unresponsive registry request. */
export const DOWNLOADS_FETCH_TIMEOUT_MS = 8000;

/** Max days per npm range window (stays safely below npm's 18-month query cap). */
export const NPM_CHUNK_DAYS = 364;

/** Registry identifiers and publication start dates for all tracked packages. */
export const DOWNLOAD_SOURCES = {
  breu: {
    openVsxNamespace: 'pedroab0',
    openVsxExtension: 'breu',
    vsCodeExtensionId: 'pedroab0.breu',
    npmPackage: '@pedroab0/breu',
    npmStartDate: '2026-10-01',
  },
  swrCatalyst: {
    npmPackage: 'swr-catalyst',
    npmStartDate: '2025-10-01',
  },
  skills: {
    npmPackage: '@pedroab0/skills',
    npmStartDate: '2026-10-01',
  },
  cnpjVo: {
    npmPackage: 'cnpj-vo',
    npmStartDate: '2026-12-09',
  },
} as const;

const BREU_FALLBACK_BREAKDOWN = [
  { label: 'Open VSX', count: 3087 },
  { label: 'VS Code', count: 437 },
  { label: 'npm', count: 264 },
];

/** Static snapshot used when an upstream registry is unreachable or fails validation. */
export const FALLBACK_DOWNLOAD_STATS: ProjectDownloadStats = {
  breu: {
    total: BREU_FALLBACK_BREAKDOWN.reduce((sum, item) => sum + item.count, 0),
    breakdown: BREU_FALLBACK_BREAKDOWN,
    source: 'fallback',
  },
  swrCatalyst: {
    total: 1500,
    source: 'fallback',
  },
  skills: {
    total: 2342,
    source: 'fallback',
  },
  cnpjVo: {
    total: 0,
    source: 'fallback',
  },
};
