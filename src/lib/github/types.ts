/** Subset of the GitHub REST API repository `license` object. */
export interface GitHubRepoLicenseApi {
  spdx_id?: string | null;
  name?: string | null;
}

/** Subset of a GitHub REST API `/users/:owner/repos` item used for project discovery. */
export interface GitHubRepoApiItem {
  name: string;
  full_name?: string;
  description: string | null;
  html_url: string;
  homepage?: string | null;
  language: string | null;
  stargazers_count: number;
  topics?: string[];
  pushed_at: string | null;
  default_branch?: string;
  private: boolean;
  fork: boolean;
  archived: boolean;
  license?: GitHubRepoLicenseApi | null;
}

/** Subset of a GitHub REST API `/releases/latest` response. */
export interface GitHubReleaseApi {
  tag_name?: string | null;
}

/** Sanitized plain-text excerpt and highlight bullets extracted from a repository `README.md`. */
export interface ReadmePreview {
  excerpt: string;
  bullets: string[];
}
