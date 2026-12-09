import type { Lang, WorkspaceFileMeta } from '@/data/workspace';

export interface StatusBarProps {
  lang: Lang;
  activeMeta: WorkspaceFileMeta | null;
  terminalOpen: boolean;
  soundEnabled: boolean;
  onToggleTerminal: () => void;
  onRunInTerminal: (command: string) => void;
  onToggleSound: () => void;
  onToggleLang: () => void;
  onDownloadCv: () => void;
}
