import type { FileId, Lang } from '@/types/workspace';

export interface OverviewViewProps {
  lang: Lang;
  onOpenFile: (fileId: FileId) => void;
  onSelectSkill: (skill: string) => void;
  onDownloadCv: () => void;
  onRunInTerminal: (command: string) => void;
  onOpenPalette: () => void;
}
