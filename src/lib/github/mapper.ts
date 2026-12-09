import type { DynamicProject, PortfolioManifest, ProjectAccent } from '../../types/projects.ts';
import type { ProjectFileId } from '../../types/workspace.ts';
import { GITHUB_OWNER, VALID_PROJECT_ACCENTS } from './constants.ts';
import { sanitizeHttpsUrl } from './manifest.ts';
import type { GitHubRepoApiItem, ReadmePreview } from './types.ts';

/** Returns a defensive deep clone of a `DynamicProject` so static baselines are never mutated. */
export function cloneProject(project: DynamicProject): DynamicProject {
  const { live } = project;
  return {
    ...project,
    tag: { ...project.tag },
    summary: { ...project.summary },
    interactiveBadge: { ...project.interactiveBadge },
    stack: [...project.stack],
    live: {
      ...live,
      topics: [...live.topics],
      ...(live.readmeExcerpt ? { readmeExcerpt: { ...live.readmeExcerpt } } : {}),
      ...(live.highlights
        ? { highlights: { en: [...live.highlights.en], pt: [...live.highlights.pt] } }
        : {}),
    },
  };
}

function pickAccent(slug: string): ProjectAccent {
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  return VALID_PROJECT_ACCENTS[hash % VALID_PROJECT_ACCENTS.length];
}

function extractLicense(repo: GitHubRepoApiItem): string | null {
  const spdx = repo.license?.spdx_id?.trim();
  if (spdx && spdx !== 'NOASSERTION') return spdx;
  return repo.license?.name?.trim() || null;
}

/** Merges live GitHub repo data, optional baseline, `.portfolio.json`, release tag, and README preview. */
export function mergeRepoProject(
  repo: GitHubRepoApiItem,
  baseline: DynamicProject | undefined,
  manifest: PortfolioManifest | null,
  releaseTag: string | null,
  readme: ReadmePreview | null
): DynamicProject {
  const base = baseline ? cloneProject(baseline) : null;
  const topics = Array.isArray(repo.topics) ? repo.topics.filter(Boolean) : [];
  const desc = repo.description?.trim() || readme?.excerpt || 'Open-source repository on GitHub';
  const defaultStack = Array.from(
    new Set([repo.language, ...topics].filter((item): item is string => Boolean(item)))
  );
  const repoUrl =
    sanitizeHttpsUrl(repo.html_url, 'repoUrl') ??
    base?.repoUrl ??
    `https://github.com/${GITHUB_OWNER}/${encodeURIComponent(repo.name)}`;
  const homepageUrl =
    manifest?.homepageUrl ?? sanitizeHttpsUrl(repo.homepage, 'homepageUrl') ?? base?.homepageUrl;
  const npmPackage = manifest?.npmPackage ?? base?.npmPackage;
  const npmStartDate = manifest?.npmStartDate ?? base?.npmStartDate;
  const readmeExcerpt = readme?.excerpt ? { en: readme.excerpt, pt: readme.excerpt } : base?.live.readmeExcerpt;
  const highlights =
    manifest?.highlights ??
    (readme?.bullets.length ? { en: readme.bullets, pt: readme.bullets } : base?.live.highlights);

  return {
    slug: repo.name,
    fileId: base?.fileId ?? (`projects/${manifest?.fileName ?? `${repo.name}.md`}` as ProjectFileId),
    title: manifest?.title ?? base?.title ?? repo.name,
    language: base?.language ?? repo.language ?? 'Markdown',
    tag: base?.tag ?? manifest?.badge ?? { en: repo.language ?? 'GitHub', pt: repo.language ?? 'GitHub' },
    summary: manifest?.summary ?? base?.summary ?? { en: desc, pt: desc },
    accent: manifest?.accent ?? base?.accent ?? pickAccent(repo.name),
    interactiveBadge: manifest?.badge ?? base?.interactiveBadge ?? { en: 'GitHub Repo', pt: 'Repo GitHub' },
    snippet: manifest?.snippet ?? base?.snippet ?? (npmPackage ? `npx ${npmPackage}` : `git clone ${repoUrl}.git`),
    stack: manifest?.stack?.length ? manifest.stack : base?.stack ?? defaultStack,
    repoUrl,
    ...(homepageUrl ? { homepageUrl } : {}),
    ...(npmPackage ? { npmPackage } : {}),
    ...(npmStartDate ? { npmStartDate } : {}),
    hasCustomView: base?.hasCustomView ?? false,
    order: manifest?.featuredOrder ?? base?.order ?? 100,
    live: {
      stars: typeof repo.stargazers_count === 'number' ? repo.stargazers_count : base?.live.stars ?? null,
      latestRelease: releaseTag ?? base?.live.latestRelease ?? null,
      npmVersion: base?.live.npmVersion ?? null,
      dependencyCount: base?.live.dependencyCount ?? null,
      primaryLanguage: repo.language ?? base?.live.primaryLanguage ?? null,
      topics: topics.length > 0 ? topics : base?.live.topics ?? [],
      pushedAt: repo.pushed_at ?? base?.live.pushedAt ?? null,
      license: extractLicense(repo) ?? base?.live.license ?? null,
      ...(readmeExcerpt ? { readmeExcerpt } : {}),
      ...(highlights ? { highlights } : {}),
      source: 'live',
    },
  };
}
