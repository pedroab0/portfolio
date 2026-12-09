import type { KeyboardEvent, RefObject } from 'react';
import type { Lang } from '@/types/workspace';

export interface TerminalPromptProps {
  lang: Lang;
  value: string;
  inputRef: RefObject<HTMLInputElement | null>;
  onChange: (value: string) => void;
  onKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void;
}
