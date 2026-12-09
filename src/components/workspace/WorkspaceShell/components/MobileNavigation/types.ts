import type { ReactNode } from 'react';
import type { FileId, Lang } from '@/data/workspace';
import type { MobileSection } from '@/types/workspace';

export interface MobileNavigationProps {
  lang: Lang;
  activeSection: MobileSection;
  drawerOpen: boolean;
  onCloseDrawer: () => void;
  onOpenFile: (fileId: FileId) => void;
  explorerTree: ReactNode;
}
