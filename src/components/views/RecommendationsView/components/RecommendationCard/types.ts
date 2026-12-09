import type { Lang, RecommendationEntry } from '@/data/workspace';

export interface RecommendationCardProps {
  recommendation: RecommendationEntry;
  lang: Lang;
  expanded: boolean;
  onToggleExpand: () => void;
}
