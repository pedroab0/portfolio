import type { StackIndex } from '@/lib/stackGraph';
import type { Lang } from '@/types/workspace';

export interface FilteredStackCategory {
  key: string;
  label: Record<Lang, string>;
  items: readonly string[];
}

export interface StackCategoryGridProps {
  categories: FilteredStackCategory[];
  lang: Lang;
  stackIndex: StackIndex;
  selectedSkill: string | null;
  onToggleSkill: (skill: string) => void;
}
