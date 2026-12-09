import { AGENT_SKILLS_CATALOG } from '../../data/projects/skillsCatalog.ts';
import type { AgentSkillSpec } from '../../data/projects/types.ts';
import { buildGitHubApiHeaders, encodeBranchPath, fetchJsonSafe, fetchTextSafe } from '../http/index.ts';
import { mergeDiscoveredSkills, parseSkillFrontmatter } from './skillParser.ts';
import type { DiscoveredSkillMeta } from './types.ts';

const REPO_SYNC_TIMEOUT_MS = 8000;
const REPO_SYNC_REVALIDATE_SECONDS = 86400;
const SKILLS_REPO_URL = 'https://api.github.com/repos/pedroab0/skills';
const SKILL_MD_PATH_RE = /^skills\/([^/]+)\/SKILL\.md$/;
const TAGS = ['skills', 'github'] as const;

async function resolveDefaultBranch(): Promise<string> {
  const repo = await fetchJsonSafe<{ default_branch?: string }>(SKILLS_REPO_URL, {
    headers: buildGitHubApiHeaders(),
    timeoutMs: REPO_SYNC_TIMEOUT_MS,
    revalidateSeconds: REPO_SYNC_REVALIDATE_SECONDS,
    tags: TAGS,
    context: 'repoSync',
    label: 'Skills repo metadata',
  });
  return repo?.default_branch?.trim() || 'main';
}

async function fetchUnknownSkillMeta(branch: string, id: string): Promise<DiscoveredSkillMeta | null> {
  const rawUrl = `https://raw.githubusercontent.com/pedroab0/skills/${encodeBranchPath(branch)}/skills/${encodeURIComponent(id)}/SKILL.md`;
  const text = await fetchTextSafe(rawUrl, {
    headers: { Accept: 'text/plain' },
    timeoutMs: REPO_SYNC_TIMEOUT_MS,
    revalidateSeconds: REPO_SYNC_REVALIDATE_SECONDS,
    tags: TAGS,
    context: 'repoSync',
    label: `SKILL.md (${id})`,
  });
  if (!text) return null;
  const parsed = parseSkillFrontmatter(text);
  return parsed ? { id, ...parsed } : null;
}

/** Discovers new skills from `pedroab0/skills` and merges them with the static baseline catalog. */
export async function syncSkillsCatalog(): Promise<AgentSkillSpec[]> {
  const branch = await resolveDefaultBranch();
  const treeUrl = `${SKILLS_REPO_URL}/git/trees/${encodeBranchPath(branch)}?recursive=1`;
  const payload = await fetchJsonSafe<{ tree?: Array<{ path?: string; type?: string }> }>(treeUrl, {
    headers: buildGitHubApiHeaders(),
    timeoutMs: REPO_SYNC_TIMEOUT_MS,
    revalidateSeconds: REPO_SYNC_REVALIDATE_SECONDS,
    tags: TAGS,
    context: 'repoSync',
    label: 'Skills tree API',
  });

  if (!payload || !Array.isArray(payload.tree)) {
    return mergeDiscoveredSkills(AGENT_SKILLS_CATALOG, []);
  }

  const baselineIds = new Set(AGENT_SKILLS_CATALOG.map((s) => s.id));
  const unknownIds = payload.tree
    .map((entry) =>
      entry.type === 'blob' || !entry.type ? SKILL_MD_PATH_RE.exec(entry.path ?? '')?.[1] : null
    )
    .filter((id): id is string => Boolean(id) && !baselineIds.has(id!));

  const fetched = await Promise.all(unknownIds.map((id) => fetchUnknownSkillMeta(branch, id)));
  return mergeDiscoveredSkills(
    AGENT_SKILLS_CATALOG,
    fetched.filter((item): item is DiscoveredSkillMeta => item !== null)
  );
}
