import type { DynamicProject, LiveBreuMeta } from '@/types/projects';
import type { Lang } from '@/types/workspace';

export interface BreuProjectViewProps {
  lang: Lang;
  project: DynamicProject;
  breuMeta?: LiveBreuMeta;
  onSelectSkill?: (skill: string) => void;
}
