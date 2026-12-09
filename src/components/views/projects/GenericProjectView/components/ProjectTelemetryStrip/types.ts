import type { DynamicProject } from '@/types/projects';
import type { Lang } from '@/types/workspace';

export interface ProjectTelemetryStripProps {
  lang: Lang;
  project: DynamicProject;
}
