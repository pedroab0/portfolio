import type { FileId, WorkspaceFileMeta } from '@/data/workspace';

export interface ExplorerFolderProps {
  label: string;
  expanded: boolean;
  files: WorkspaceFileMeta[];
  activeFile: FileId | null;
  onToggle: () => void;
  onOpenFile: (fileId: FileId) => void;
}
