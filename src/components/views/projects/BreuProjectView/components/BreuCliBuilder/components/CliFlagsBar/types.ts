import type { Lang } from '@/data/workspace';
import type { BreuCliFlags } from '@/lib/breuCli';

export interface CliFlagsBarProps {
  lang: Lang;
  flags: BreuCliFlags;
  canUseLocalScope: boolean;
  canUseSymlink: boolean;
  onFlagsChange: (patch: Partial<BreuCliFlags>) => void;
}
