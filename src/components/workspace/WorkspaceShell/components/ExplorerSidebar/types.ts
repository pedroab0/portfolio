import type { ReactNode } from 'react';
import type { Lang } from '@/data/workspace';

export interface ExplorerSidebarProps {
  lang: Lang;
  fileCount: number;
  children: ReactNode;
}
