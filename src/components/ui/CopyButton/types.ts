import type { Lang } from '@/types/workspace';

export interface CopyButtonProps {
  value: string;
  lang: Lang;
  label?: string;
  ariaLabel?: string;
  className?: string;
}
