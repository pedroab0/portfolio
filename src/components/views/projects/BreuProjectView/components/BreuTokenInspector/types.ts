import type { BreuTokenId, Lang } from '@/data/workspace';

export interface BreuTokenInspectorProps {
  lang: Lang;
  activeToken: BreuTokenId | null;
  lockedToken: BreuTokenId | null;
  onClearLock: () => void;
}

export const TOKEN_TEXT_CLASS: Record<BreuTokenId, string> = {
  '*BG': 'text-ink-muted',
  '*FG': 'text-ink',
  '*CYAN': 'text-syn-cyan',
  '*GREEN': 'text-syn-green',
  '*PINK': 'text-syn-pink',
  '*PURPLE': 'text-syn-purple',
  '*ORANGE': 'text-syn-orange',
  '*YELLOW': 'text-syn-yellow',
  '*BLUE': 'text-syn-blue',
  '*RED': 'text-syn-red',
};
