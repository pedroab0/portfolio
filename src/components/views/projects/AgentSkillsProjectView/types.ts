import type { AgentSkillSpec } from '@/data/projects/types';
import type { DynamicProject } from '@/types/projects';
import type { Lang } from '@/types/workspace';

export interface AgentSkillsProjectViewProps {
  lang: Lang;
  project: DynamicProject;
  skillsCatalog?: AgentSkillSpec[];
  onSelectSkill?: (skill: string) => void;
}
