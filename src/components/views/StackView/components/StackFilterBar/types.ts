import type { Lang } from '@/types/workspace';

export interface StackFilterBarProps {
  lang: Lang;
  query: string;
  matchCount: number;
  totalCount: number;
  onChange: (value: string) => void;
}
