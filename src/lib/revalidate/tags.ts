import {
  ALLOWED_REVALIDATE_TAGS,
  DEFAULT_GITHUB_REVALIDATE_TAGS,
  GITHUB_REVALIDATE_EVENTS,
} from './constants.ts';
import type { ResolveRevalidateTagsParams, RevalidateTag } from './types.ts';

const ALLOWED_TAG_SET = new Set<string>(ALLOWED_REVALIDATE_TAGS);
const GITHUB_EVENT_SET = new Set<string>(GITHUB_REVALIDATE_EVENTS);

const REPO_EXTRA_TAGS = new Map<string, RevalidateTag>([
  ['breu', 'breu'],
  ['skills', 'skills'],
]);

const extractRepositoryName = (payload: unknown): string | null => {
  if (payload === null || typeof payload !== 'object' || !('repository' in payload)) {
    return null;
  }
  const { repository } = payload as { repository?: unknown };
  if (repository === null || typeof repository !== 'object' || !('name' in repository)) {
    return null;
  }
  const { name } = repository as { name?: unknown };
  return typeof name === 'string' ? name : null;
};

const filterRequestedTags = (requestedTags: unknown): string[] => {
  if (!Array.isArray(requestedTags)) {
    return [];
  }
  const unique = new Set<string>();
  for (const tag of requestedTags) {
    if (typeof tag === 'string' && ALLOWED_TAG_SET.has(tag)) {
      unique.add(tag);
    }
  }
  return [...unique];
};

/**
 * Resolves the deduplicated list of Next.js ISR tags to expire for a webhook request.
 * Filters explicit `requestedTags` strictly against `ALLOWED_REVALIDATE_TAGS` and appends
 * per-repo `project:<repo>` and repo-specific tags for eligible GitHub events.
 */
export function resolveRevalidateTags(params: ResolveRevalidateTagsParams): string[] {
  const { githubEvent, payload, requestedTags } = params;

  if (requestedTags !== undefined) {
    return filterRequestedTags(requestedTags);
  }

  if (githubEvent !== null) {
    if (!GITHUB_EVENT_SET.has(githubEvent)) {
      return [];
    }
    const tags: string[] = [...DEFAULT_GITHUB_REVALIDATE_TAGS];
    const repoName = extractRepositoryName(payload);
    if (repoName && /^[A-Za-z0-9._-]+$/.test(repoName)) {
      tags.push(`project:${repoName}`);
    }
    const extraTag = repoName ? REPO_EXTRA_TAGS.get(repoName) : undefined;
    if (extraTag && !tags.includes(extraTag)) {
      tags.push(extraTag);
    }
    return tags;
  }

  return [...DEFAULT_GITHUB_REVALIDATE_TAGS];
}
