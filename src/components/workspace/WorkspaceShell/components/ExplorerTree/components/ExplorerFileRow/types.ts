import type { FileId } from '@/data/workspace';

export interface ExplorerFileRowProps {
  fileId: FileId;
  label: string;
  isActive: boolean;
  onOpenFile: (id: FileId) => void;
}
