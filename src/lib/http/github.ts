const DEFAULT_GITHUB_API_VERSION = '2022-11-28';

/** Builds standard GitHub REST API headers, attaching `GITHUB_TOKEN` when configured. */
export function buildGitHubApiHeaders(apiVersion = DEFAULT_GITHUB_API_VERSION): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': apiVersion,
    'User-Agent': 'pedroab0-portfolio',
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}
