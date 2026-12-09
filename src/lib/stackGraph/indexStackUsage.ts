import { CAREER_ENTRIES } from '../../data/career/index.ts';
import { FLAGSHIP_PROJECT_BASELINES } from '../../data/projects/baselines.ts';
import { STACK_CATEGORIES } from '../../data/stack.ts';
import type { DynamicProject } from '../../types/projects.ts';
import type { CareerEntry, LocalizedText } from '../../types/workspace.ts';
import { matchesSkillToken, resolveCanonicalSkillKey } from './projectLinks.ts';
import type { StackIndex, StackReference } from './types.ts';

function buildReferencesForSkill(
  skill: string,
  projects: readonly DynamicProject[],
  careers: readonly CareerEntry[]
): StackReference[] {
  const projectRefs: StackReference[] = projects
    .filter((project) =>
      matchesSkillToken(skill, [...project.stack, project.live.primaryLanguage])
    )
    .map((project) => ({
      fileId: project.fileId,
      kind: 'project',
      title: project.title,
      subtitle: project.interactiveBadge,
    }));

  const careerRefs: StackReference[] = careers
    .filter((entry) => matchesSkillToken(skill, entry.stack))
    .map((entry) => ({
      fileId: entry.id,
      kind: 'career',
      title: entry.company,
      subtitle: entry.period,
    }));

  return [...projectRefs, ...careerRefs];
}

/**
 * Builds an immutable stack reference index scoped strictly to curated `STACK_CATEGORIES`.
 * Generic repo topics not present in `STACK_CATEGORIES` resolve to `null` category labels.
 */
export function buildStackIndex(
  projects: readonly DynamicProject[],
  careers: readonly CareerEntry[]
): StackIndex {
  const referencesMap = new Map<string, StackReference[]>();
  const categoryMap = new Map<string, LocalizedText>();

  for (const category of STACK_CATEGORIES) {
    for (const item of category.items) {
      const key = item.toLowerCase();
      referencesMap.set(key, buildReferencesForSkill(item, projects, careers));
      categoryMap.set(key, category.label);
    }
  }

  return {
    getReferences(skill: string): StackReference[] {
      return referencesMap.get(resolveCanonicalSkillKey(skill)) ?? [];
    },
    getCategoryLabel(skill: string): LocalizedText | null {
      return categoryMap.get(resolveCanonicalSkillKey(skill)) ?? null;
    },
  };
}

const DEFAULT_STACK_INDEX = buildStackIndex(FLAGSHIP_PROJECT_BASELINES, CAREER_ENTRIES);

/** Resolves verified project and career references for a technology name using baseline data. */
export function getSkillReferences(skill: string): StackReference[] {
  return DEFAULT_STACK_INDEX.getReferences(skill);
}

/** Finds the curated localized category label for a technology name, or `null` if uncategorized. */
export function getSkillCategoryLabel(skill: string): LocalizedText | null {
  return DEFAULT_STACK_INDEX.getCategoryLabel(skill);
}
