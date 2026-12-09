import type { FileId, Lang } from '@/data/workspace';
import type { SoundCue } from '@/lib/sound';
import type { PendingTerminalCommand } from '@/hooks/useTerminalDock';

export interface WorkspaceEditorAreaProps {
  lang: Lang;
  openTabs: FileId[];
  activeFile: FileId | null;
  focusedSkill: string | null;
  terminalOpen: boolean;
  pendingCommand: PendingTerminalCommand | null;
  onSelectTab: (fileId: FileId) => void;
  onCloseTab: (fileId: FileId) => void;
  onSelectSkill: (skill: string | null) => void;
  onOpenSkill: (skill: string) => void;
  onOpenFile: (fileId: FileId) => void;
  onSelectLang: (lang: Lang) => void;
  onDownloadCv: () => void;
  onOpenPalette: () => void;
  onRunInTerminal: (command: string) => void;
  onConsumePendingCommand: () => void;
  onCloseTerminal: () => void;
  onPlayCue: (cue: SoundCue) => void;
}
