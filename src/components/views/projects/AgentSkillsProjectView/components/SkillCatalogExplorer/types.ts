import type { AgentSkillSpec } from '@/data/projects/types';
import type { Lang } from '@/data/workspace';

export interface SkillCatalogExplorerProps {
  lang: Lang;
  skills?: AgentSkillSpec[];
  activeSkillId: string;
  onSelectSkill: (id: string) => void;
}

export const SKILL_DOMAIN_BADGE_STYLE = {
  sdd: 'bg-tint-pink text-syn-pink',
  fast: 'bg-tint-cyan text-syn-cyan',
  architecture: 'bg-tint-purple text-syn-purple',
} as const;
