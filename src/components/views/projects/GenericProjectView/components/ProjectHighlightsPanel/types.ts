import type { DynamicProject } from '@/types/projects';
import type { Lang } from '@/types/workspace';

export interface ProjectHighlightsPanelProps {
  lang: Lang;
  project: DynamicProject;
}
