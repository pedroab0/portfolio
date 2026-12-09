import type { FileId, Lang } from '@/types/workspace';
import type { SoundCue } from '@/lib/sound';

export interface TerminalPanelProps {
  open: boolean;
  lang: Lang;
  pendingCommand: { id: number; text: string } | null;
  onConsumePendingCommand: () => void;
  onOpenFile: (fileId: FileId) => void;
  onSelectLang: (lang: Lang) => void;
  onDownloadCv: () => void;
  onClose: () => void;
  onPlayCue: (cue: SoundCue) => void;
}
