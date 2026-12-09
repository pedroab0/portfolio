import type { DynamicProject } from '@/types/projects';
import type { Lang } from '@/types/workspace';

export interface WorkspacePulseCardProps {
  lang: Lang;
  projects: readonly DynamicProject[];
  onRunInTerminal: (command: string) => void;
  onOpenPalette: () => void;
}
