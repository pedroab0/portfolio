import type { FileId, Lang } from '@/data/workspace';

export interface CareerStripProps {
  lang: Lang;
  onOpenFile: (fileId: FileId) => void;
}
