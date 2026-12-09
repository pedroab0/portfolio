import type { FileId, Lang } from '@/data/workspace';

export type StackDisplayMode = 'structured' | 'json';

export interface StackViewProps {
  lang: Lang;
  focusedSkill?: string | null;
  onSelectSkill?: (skill: string | null) => void;
  onOpenFile: (fileId: FileId) => void;
}
