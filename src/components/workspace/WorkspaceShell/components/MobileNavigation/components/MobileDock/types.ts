import type { FileId, Lang } from '@/data/workspace';
import type { MobileSection } from '@/types/workspace';

export interface MobileDockProps {
  lang: Lang;
  activeSection: MobileSection;
  onOpenFile: (fileId: FileId) => void;
}
