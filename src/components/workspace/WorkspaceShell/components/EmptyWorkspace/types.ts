import type { Lang } from '@/data/workspace';

export interface EmptyWorkspaceProps {
  lang: Lang;
  onOpenOverview: () => void;
  onOpenPalette: () => void;
}
