import type { PortfolioManifest } from '../../types/projects.ts';
import {
  buildGitHubApiHeaders,
  encodeBranchPath,
  fetchJsonSafe,
  fetchTextSafe,
} from '../http/index.ts';
import {
  GITHUB_API_BASE,
  GITHUB_API_VERSION,
  GITHUB_FETCH_TIMEOUT_MS,
  GITHUB_OWNER,
  GITHUB_RAW_BASE,
  GITHUB_REVALIDATE_SECONDS,
} from './constants.ts';
import { parsePortfolioManifest } from './manifest.ts';
import type { GitHubReleaseApi, GitHubRepoApiItem } from './types.ts';

const baseTags = (repoName?: string): string[] =>
  repoName ? ['github', 'projects', `project:${repoName}`] : ['github', 'projects'];

/** Lists up to 100 owner repositories sorted by recent push, returning `null` on failure. */
export async function fetchOwnerRepos(): Promise<GitHubRepoApiItem[] | null> {
  const url = `${GITHUB_API_BASE}/users/${GITHUB_OWNER}/repos?type=owner&per_page=100&sort=pushed`;
  const payload = await fetchJsonSafe<unknown>(url, {
    headers: buildGitHubApiHeaders(GITHUB_API_VERSION),
    timeoutMs: GITHUB_FETCH_TIMEOUT_MS,
    revalidateSeconds: GITHUB_REVALIDATE_SECONDS,
    tags: baseTags(),
    context: 'github',
    label: 'Repos API',
  });
  if (payload === null) return null;
  if (!Array.isArray(payload)) {
    console.warn('[github] Repos API returned non-array payload');
    return null;
  }
  return payload as GitHubRepoApiItem[];
}

/** Fetches the latest release `tag_name` for `repoName`, or `null` if none exists. */
export async function fetchLatestReleaseTag(repoName: string): Promise<string | null> {
  const url = `${GITHUB_API_BASE}/repos/${GITHUB_OWNER}/${encodeURIComponent(repoName)}/releases/latest`;
  const payload = await fetchJsonSafe<GitHubReleaseApi>(url, {
    headers: buildGitHubApiHeaders(GITHUB_API_VERSION),
    timeoutMs: GITHUB_FETCH_TIMEOUT_MS,
    revalidateSeconds: GITHUB_REVALIDATE_SECONDS,
    tags: baseTags(repoName),
    context: 'github',
    label: `Latest release (${repoName})`,
    ignore404: true,
  });
  return payload?.tag_name?.trim() || null;
}

/** Fetches and validates an optional `.portfolio.json` manifest from `branch`, or `null` if absent. */
export async function fetchPortfolioManifest(
  repoName: string,
  branch: string
): Promise<PortfolioManifest | null> {
  const url = `${GITHUB_RAW_BASE}/${GITHUB_OWNER}/${encodeURIComponent(repoName)}/${encodeBranchPath(branch)}/.portfolio.json`;
  const payload = await fetchJsonSafe<unknown>(url, {
    headers: { Accept: 'application/json' },
    timeoutMs: GITHUB_FETCH_TIMEOUT_MS,
    revalidateSeconds: GITHUB_REVALIDATE_SECONDS,
    tags: baseTags(repoName),
    context: 'github',
    label: `Manifest (${repoName})`,
    ignore404: true,
  });
  return payload === null ? null : parsePortfolioManifest(payload);
}

/** Fetches the raw `README.md` text from `branch`, or `null` when missing or unreachable. */
export async function fetchRepoReadme(repoName: string, branch: string): Promise<string | null> {
  const url = `${GITHUB_RAW_BASE}/${GITHUB_OWNER}/${encodeURIComponent(repoName)}/${encodeBranchPath(branch)}/README.md`;
  return fetchTextSafe(url, {
    headers: { Accept: 'text/plain' },
    timeoutMs: GITHUB_FETCH_TIMEOUT_MS,
    revalidateSeconds: GITHUB_REVALIDATE_SECONDS,
    tags: baseTags(repoName),
    context: 'github',
    label: `README (${repoName})`,
    ignore404: true,
  });
}
