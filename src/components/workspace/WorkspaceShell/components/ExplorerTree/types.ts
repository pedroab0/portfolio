import type { FileId, Lang } from '@/types/workspace';

export interface ExplorerTreeProps {
  lang: Lang;
  activeFile: FileId | null;
  projectsExpanded: boolean;
  careerExpanded: boolean;
  onToggleProjects: () => void;
  onToggleCareer: () => void;
  onOpenFile: (fileId: FileId) => void;
}
