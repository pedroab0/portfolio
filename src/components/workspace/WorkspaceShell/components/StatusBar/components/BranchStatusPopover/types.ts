import type { Lang } from '@/types/workspace';

export interface BranchStatusPopoverProps {
  lang: Lang;
  onRunInTerminal: (command: string) => void;
}
