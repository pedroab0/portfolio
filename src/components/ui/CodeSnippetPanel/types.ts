import type { ReactNode } from 'react';
import type { Lang } from '@/data/workspace';

export interface CodeSnippetPanelProps {
  title?: string;
  code: string;
  lang: Lang;
  headerSlot?: ReactNode;
}
