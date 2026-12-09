import type { Lang } from '@/data/workspace';

export interface IdentityHeaderProps {
  lang: Lang;
  onSelectSkill: (skill: string) => void;
  onOpenContact: () => void;
  onDownloadCv: () => void;
}
