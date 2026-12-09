import type { FileId, Lang } from '@/data/workspace';
import type { SoundCue } from '@/lib/sound';

export interface WorkspaceViewRendererProps {
  activeFile: FileId | null;
  lang: Lang;
  focusedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
  onOpenSkill: (skill: string) => void;
  onOpenFile: (fileId: FileId) => void;
  onDownloadCv: () => void;
  onOpenPalette: () => void;
  onRunInTerminal: (command: string) => void;
  onPlayCue: (cue: SoundCue) => void;
}
