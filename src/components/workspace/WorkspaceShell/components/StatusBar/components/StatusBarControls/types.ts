import type { Lang } from '@/types/workspace';

export interface StatusBarControlsProps {
  lang: Lang;
  terminalOpen: boolean;
  soundEnabled: boolean;
  onToggleTerminal: () => void;
  onToggleSound: () => void;
  onToggleLang: () => void;
  onDownloadCv: () => void;
}
