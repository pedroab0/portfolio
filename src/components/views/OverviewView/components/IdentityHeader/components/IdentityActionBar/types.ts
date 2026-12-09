import type { Lang } from '@/data/workspace';

export interface IdentityActionBarProps {
  lang: Lang;
  onOpenContact: () => void;
  onDownloadCv: () => void;
}
