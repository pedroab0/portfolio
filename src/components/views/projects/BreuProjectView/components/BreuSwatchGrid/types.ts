import type { BreuTokenId, Lang } from '@/data/workspace';

export interface BreuSwatchGridProps {
  lang: Lang;
  activeToken: BreuTokenId | null;
  lockedToken: BreuTokenId | null;
  onHoverToken: (token: BreuTokenId | null) => void;
  onSelectToken: (token: BreuTokenId) => void;
}
