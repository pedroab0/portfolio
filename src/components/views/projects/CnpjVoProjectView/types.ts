import type { DynamicProject } from '@/types/projects';
import type { Lang } from '@/types/workspace';

export interface CnpjVoProjectViewProps {
  lang: Lang;
  project: DynamicProject;
  onSelectSkill?: (skill: string) => void;
}
