import type { CareerFileId, FileId, Lang } from '@/types/workspace';

export interface CareerViewProps {
  activeId: CareerFileId;
  lang: Lang;
  onOpenFile: (fileId: FileId) => void;
}
