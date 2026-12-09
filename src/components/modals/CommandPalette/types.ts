import type { FileId, Lang } from '@/data/workspace';

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  soundEnabled: boolean;
  onSelectFile: (fileId: FileId) => void;
  onSelectSkill: (skill: string) => void;
  onToggleLang: () => void;
  onToggleSidebar: () => void;
  onToggleTerminal: () => void;
  onRunInTerminal: (command: string) => void;
  onToggleSound: () => void;
  onDownloadCv: () => void;
  onNotify: (message: string) => void;
}

export type PaletteIconKind =
  | 'file'
  | 'lang'
  | 'copy'
  | 'download'
  | 'sidebar'
  | 'terminal'
  | 'sound'
  | 'spark'
  | 'skill'
  | 'external';

export interface PaletteItem {
  id: string;
  group: 'files' | 'actions' | 'skills';
  title: string;
  subtitle: string;
  keywords: string;
  fileId?: FileId;
  shortcut?: string;
  icon: PaletteIconKind;
  run: () => void;
}

export interface BuildActionItemsParams {
  lang: Lang;
  soundEnabled: boolean;
  closeDialog: () => void;
  onToggleLang: () => void;
  onToggleSidebar: () => void;
  onToggleTerminal: () => void;
  onRunInTerminal: (command: string) => void;
  onToggleSound: () => void;
  onDownloadCv: () => void;
  onNotify: (message: string) => void;
}
