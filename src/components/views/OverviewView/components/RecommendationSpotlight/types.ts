import type { FileId, Lang } from '@/data/workspace';

export interface RecommendationSpotlightProps {
  lang: Lang;
  onOpenFile: (fileId: FileId) => void;
}
