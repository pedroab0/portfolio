import type { ProjectAccent } from '../../types/projects.ts';

/** GitHub username scanned for portfolio repositories. */
export const GITHUB_OWNER = 'pedroab0';
/** Base URL for the GitHub REST API. */
export const GITHUB_API_BASE = 'https://api.github.com';
/** Base URL for raw repository file downloads on GitHub. */
export const GITHUB_RAW_BASE = 'https://raw.githubusercontent.com';
/** Pinned `X-GitHub-Api-Version` header sent with REST requests. */
export const GITHUB_API_VERSION = '2022-11-28';
/** ISR revalidation window (seconds) for GitHub API fetches. */
export const GITHUB_REVALIDATE_SECONDS = 86400;
/** Abort timeout (milliseconds) applied to GitHub HTTP requests. */
export const GITHUB_FETCH_TIMEOUT_MS = 8000;

/** Allowlist of Breu accent tokens accepted from `.portfolio.json` manifests. */
export const VALID_PROJECT_ACCENTS: readonly ProjectAccent[] = [
  'purple',
  'green',
  'pink',
  'orange',
  'cyan',
  'blue',
  'yellow',
];

/** Returns the configured GitHub discovery topic (`PORTFOLIO_GITHUB_TOPIC`), defaulting to `'portfolio'`. */
export function getPortfolioTopic(): string {
  const configured = process.env.PORTFOLIO_GITHUB_TOPIC?.trim();
  return configured || 'portfolio';
}
