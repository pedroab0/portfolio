import type { BreuTokenId, Lang } from '@/data/workspace';

export interface TokenInspectorFooterProps {
  lang: Lang;
  activeToken: BreuTokenId | null;
  lockedToken: BreuTokenId | null;
  onClearLock: () => void;
}
