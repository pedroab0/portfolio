import type { CareerEntry, FileId, Lang } from '@/data/workspace';

export interface CareerTimelineNavProps {
  activeId: CareerEntry['id'];
  lang: Lang;
  onOpenFile: (fileId: FileId) => void;
}
