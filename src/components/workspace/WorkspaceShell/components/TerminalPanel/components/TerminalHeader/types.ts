import type { Lang } from '@/types/workspace';

export interface TerminalHeaderProps {
  lang: Lang;
  onQuickRun: (command: string) => void;
  onClear: () => void;
  onClose: () => void;
}
