/** Allowlist of Next.js ISR cache tags accepted by `POST /api/revalidate`. */
export const ALLOWED_REVALIDATE_TAGS = [
  'projects',
  'github',
  'npm',
  'downloads',
  'credly',
  'breu',
  'skills',
] as const;

/** Default cache tags invalidated on eligible GitHub webhook events. */
export const DEFAULT_GITHUB_REVALIDATE_TAGS = [
  'projects',
  'github',
  'npm',
  'downloads',
] as const;

/** GitHub webhook `X-GitHub-Event` types that trigger portfolio revalidation. */
export const GITHUB_REVALIDATE_EVENTS = ['release', 'push', 'repository'] as const;
