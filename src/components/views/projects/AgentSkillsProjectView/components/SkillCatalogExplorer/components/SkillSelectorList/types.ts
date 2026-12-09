import type { AgentSkillSpec, Lang } from '@/data/workspace';

export interface SkillSelectorListProps {
  lang: Lang;
  skills: AgentSkillSpec[];
  activeSkillId: string;
  onSelectSkill: (id: string) => void;
}
