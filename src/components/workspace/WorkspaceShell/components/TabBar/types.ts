import type { FileId, Lang } from '@/data/workspace';

export interface TabBarProps {
  lang: Lang;
  openTabs: FileId[];
  activeFile: FileId | null;
  onSelectTab: (fileId: FileId) => void;
  onCloseTab: (fileId: FileId) => void;
}
