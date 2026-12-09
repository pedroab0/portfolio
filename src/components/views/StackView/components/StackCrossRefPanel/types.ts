import type { StackIndex } from '@/lib/stackGraph';
import type { FileId, Lang } from '@/types/workspace';

export interface StackCrossRefPanelProps {
  skill: string;
  lang: Lang;
  stackIndex: StackIndex;
  onOpenFile: (fileId: FileId) => void;
  onClose: () => void;
}
