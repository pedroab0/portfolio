import type { DynamicProject } from '@/types/projects';
import type { FileId, Lang } from '@/types/workspace';

export interface FeaturedProjectsGridProps {
  lang: Lang;
  projects: readonly DynamicProject[];
  onOpenFile: (fileId: FileId) => void;
}
