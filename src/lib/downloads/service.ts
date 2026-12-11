import type { DynamicProject } from '../../types/projects.ts';
import { DOWNLOAD_SOURCES, FALLBACK_DOWNLOAD_STATS } from './constants.ts';
import { fetchOpenVsxDownloads, fetchVsCodeMarketplaceDownloads } from './extensionFetchers.ts';
import { fetchNpmAllTime } from './npmFetcher.ts';
import type { PackageDownloadStats } from './types.ts';

const DEFAULT_DYNAMIC_NPM_START_DATE = '2025-01-01';

/** Aggregates Breu downloads across Open VSX, VS Code Marketplace, and npm. */
async function getBreuDownloads(): Promise<PackageDownloadStats> {
  const { openVsxNamespace, openVsxExtension, vsCodeExtensionId, npmPackage, npmStartDate } =
    DOWNLOAD_SOURCES.breu;
  const [openVsx, vsCode, npmTotal] = await Promise.all([
    fetchOpenVsxDownloads(openVsxNamespace, openVsxExtension),
    fetchVsCodeMarketplaceDownloads(vsCodeExtensionId),
    fetchNpmAllTime(npmPackage, npmStartDate),
  ]);

  const fallbackMap = new Map(FALLBACK_DOWNLOAD_STATS.breu.breakdown?.map((b) => [b.label, b.count]));
  const openVsxCount = openVsx ?? fallbackMap.get('Open VSX') ?? 0;
  const vsCodeCount = vsCode ?? fallbackMap.get('VS Code') ?? 0;
  const npmCount = npmTotal ?? fallbackMap.get('npm') ?? 0;
  const liveCount = [openVsx, vsCode, npmTotal].filter((v) => v !== null).length;

  return {
    total: openVsxCount + vsCodeCount + npmCount,
    breakdown: [
      { label: 'Open VSX', count: openVsxCount },
      { label: 'VS Code', count: vsCodeCount },
      { label: 'npm', count: npmCount },
    ],
    source: liveCount === 3 ? 'live' : liveCount > 0 ? 'partial' : 'fallback',
  };
}

/** Resolves all-time npm downloads for a single package with static fallback. */
async function getNpmPackageStats(
  pkgName: string,
  createdIso: string,
  fallback: PackageDownloadStats
): Promise<PackageDownloadStats> {
  const allTime = await fetchNpmAllTime(pkgName, createdIso);
  if (allTime === null) {
    return { ...fallback, breakdown: fallback.breakdown?.map((item) => ({ ...item })) };
  }
  return { total: allTime, source: 'live' };
}

type DownloadResolver = (project: DynamicProject) => Promise<PackageDownloadStats | null>;

const FLAGSHIP_DOWNLOAD_RESOLVERS: Readonly<Record<string, DownloadResolver>> = {
  breu: () => getBreuDownloads(),
  'swr-catalyst': (p) =>
    getNpmPackageStats(
      p.npmPackage ?? DOWNLOAD_SOURCES.swrCatalyst.npmPackage,
      p.npmStartDate ?? DOWNLOAD_SOURCES.swrCatalyst.npmStartDate,
      FALLBACK_DOWNLOAD_STATS.swrCatalyst
    ),
  skills: (p) =>
    getNpmPackageStats(
      p.npmPackage ?? DOWNLOAD_SOURCES.skills.npmPackage,
      p.npmStartDate ?? DOWNLOAD_SOURCES.skills.npmStartDate,
      FALLBACK_DOWNLOAD_STATS.skills
    ),
  'cnpj-vo': (p) =>
    getNpmPackageStats(
      p.npmPackage ?? DOWNLOAD_SOURCES.cnpjVo.npmPackage,
      p.npmStartDate ?? DOWNLOAD_SOURCES.cnpjVo.npmStartDate,
      FALLBACK_DOWNLOAD_STATS.cnpjVo
    ),
};

async function resolveProjectDownloads(project: DynamicProject): Promise<PackageDownloadStats | null> {
  const flagshipResolver = FLAGSHIP_DOWNLOAD_RESOLVERS[project.slug];
  if (flagshipResolver) return flagshipResolver(project);
  if (!project.npmPackage) return null;
  const allTime = await fetchNpmAllTime(
    project.npmPackage,
    project.npmStartDate ?? DEFAULT_DYNAMIC_NPM_START_DATE
  );
  return allTime === null ? null : { total: allTime, source: 'live' };
}

/** Fetches all-time download stats keyed by slug for all projects with package registries. */
export async function getDownloadsForProjects(
  projects: readonly DynamicProject[]
): Promise<Record<string, PackageDownloadStats>> {
  const entries = await Promise.all(
    projects.map(async (p) => [p.slug, await resolveProjectDownloads(p)] as const)
  );
  return Object.fromEntries(entries.filter((e): e is [string, PackageDownloadStats] => e[1] !== null));
}
