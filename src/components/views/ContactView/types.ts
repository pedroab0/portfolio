import type { Lang } from '@/data/workspace';
import type { SoundCue } from '@/lib/sound';

export interface ContactViewProps {
  lang: Lang;
  onDownloadCv: () => void;
  onPlayCue?: (cue: SoundCue) => void;
}
