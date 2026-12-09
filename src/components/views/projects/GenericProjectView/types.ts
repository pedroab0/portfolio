import type { DynamicProject } from '@/types/projects';
import type { Lang } from '@/types/workspace';

export interface GenericProjectViewProps {
  lang: Lang;
  project: DynamicProject;
  onSelectSkill?: (skill: string) => void;
}
