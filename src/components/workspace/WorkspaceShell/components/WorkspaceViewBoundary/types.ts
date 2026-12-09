import type { ReactNode } from 'react';
import type { FileId, Lang } from '@/types/workspace';

export interface WorkspaceViewBoundaryProps {
  activeFile: FileId | null;
  lang: Lang;
  children: ReactNode;
}
