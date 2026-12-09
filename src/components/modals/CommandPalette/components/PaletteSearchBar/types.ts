import type { KeyboardEvent, RefObject } from 'react';
import type { Lang } from '@/types/workspace';

export interface PaletteSearchBarProps {
  lang: Lang;
  titleId: string;
  inputId: string;
  listboxId: string;
  hasResults: boolean;
  activeOptionId?: string;
  inputRef: RefObject<HTMLInputElement | null>;
  query: string;
  onQueryChange: (value: string) => void;
  onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
  onClose: () => void;
}
