import {
  FLAGSHIP_PROJECT_BASELINES,
  FLAGSHIP_REPO_SLUGS,
} from '../../data/projects/baselines.ts';
import type { DynamicProject } from '../../types/projects.ts';
import { getPortfolioTopic } from './constants.ts';
import {
  fetchLatestReleaseTag,
  fetchOwnerRepos,
  fetchPortfolioManifest,
  fetchRepoReadme,
} from './fetcher.ts';
import { cloneProject, mergeRepoProject } from './mapper.ts';
import { extractReadmePreview } from './readme.ts';
import type { GitHubRepoApiItem } from './types.ts';

/** Keeps only public, non-fork, non-archived repos matching `topic` or listed in `flagshipSlugs`. */
export function filterEligibleRepos(
  repos: readonly GitHubRepoApiItem[],
  topic: string,
  flagshipSlugs: readonly string[]
): GitHubRepoApiItem[] {
  const normalizedTopic = topic.toLowerCase();
  const flagshipSet = new Set(flagshipSlugs);

  return repos.filter((repo) => {
    if (repo.private !== false || repo.fork !== false || repo.archived !== false) {
      return false;
    }
    const topics = Array.isArray(repo.topics)
      ? repo.topics.map((item) => item.toLowerCase())
      : [];
    return topics.includes(normalizedTopic) || flagshipSet.has(repo.name);
  });
}

async function enrichRepo(
  repo: GitHubRepoApiItem,
  baseline: DynamicProject | undefined
): Promise<DynamicProject> {
  const branch = repo.default_branch?.trim() || 'main';
  const [manifest, releaseTag] = await Promise.all([
    fetchPortfolioManifest(repo.name, branch),
    fetchLatestReleaseTag(repo.name),
  ]);

  const needsReadme = !baseline && !manifest?.highlights;
  const readmeText = needsReadme ? await fetchRepoReadme(repo.name, branch) : null;
  const readmePreview = readmeText ? extractReadmePreview(readmeText) : null;

  return mergeRepoProject(repo, baseline, manifest, releaseTag, readmePreview);
}

function compareProjects(a: DynamicProject, b: DynamicProject): number {
  if (a.order !== b.order) return a.order - b.order;
  const starDiff = (b.live.stars ?? -1) - (a.live.stars ?? -1);
  if (starDiff !== 0) return starDiff;
  return a.slug.localeCompare(b.slug);
}

/** Discovers and enriches portfolio projects from GitHub, falling back to cloned flagship baselines on failure. */
export async function discoverPortfolioProjects(): Promise<DynamicProject[]> {
  try {
    const repos = await fetchOwnerRepos();
    if (!repos) {
      return FLAGSHIP_PROJECT_BASELINES.map(cloneProject);
    }

    const topic = getPortfolioTopic();
    const eligible = filterEligibleRepos(repos, topic, FLAGSHIP_REPO_SLUGS);
    const baselineBySlug = new Map(FLAGSHIP_PROJECT_BASELINES.map((item) => [item.slug, item]));

    const enriched = await Promise.all(
      eligible.map((repo) => enrichRepo(repo, baselineBySlug.get(repo.name)))
    );

    const bySlug = new Map<string, DynamicProject>(
      enriched.map((project) => [project.slug, project])
    );

    for (const baseline of FLAGSHIP_PROJECT_BASELINES) {
      if (!bySlug.has(baseline.slug)) {
        bySlug.set(baseline.slug, cloneProject(baseline));
      }
    }

    return Array.from(bySlug.values()).sort(compareProjects);
  } catch (err) {
    console.warn('[github] Project discovery failed, returning fallback baselines:', err);
    return FLAGSHIP_PROJECT_BASELINES.map(cloneProject);
  }
}
