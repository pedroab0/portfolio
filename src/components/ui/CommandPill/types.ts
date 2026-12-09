import type { Lang } from '@/data/workspace';

export interface CommandPillProps {
  command: string;
  lang: Lang;
  iconColorClass?: string;
  fullWidth?: boolean;
}
