import type { ReactNode } from 'react';
import type { Lang } from '@/data/workspace';

export interface MobileDrawerProps {
  lang: Lang;
  open: boolean;
  onClose: () => void;
  explorerTree: ReactNode;
}
