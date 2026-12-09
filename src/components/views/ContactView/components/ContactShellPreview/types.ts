import type { Lang } from '@/data/workspace';
import type { SoundCue } from '@/lib/sound';

export type ContactCommandId = 'status' | 'email' | 'cv' | 'github' | 'linkedin';

export interface ContactShellEntry {
  id: number;
  command: string;
  output: string[];
  ok: boolean;
}

export interface ContactShellPreviewProps {
  lang: Lang;
  onDownloadCv: () => void;
  onPlayCue?: (cue: SoundCue) => void;
}
