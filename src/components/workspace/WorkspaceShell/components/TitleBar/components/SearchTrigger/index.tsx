'use client';

import { Search } from 'lucide-react';
import { UI_COPY } from '@/data/workspace';
import type { SearchTriggerProps } from './types';

export function SearchTrigger({ lang, onOpenPalette }: SearchTriggerProps) {
  const t = UI_COPY[lang];

  return (
    <button
      type="button"
      onClick={onOpenPalette}
      aria-label={t.searchAria}
      className="ui-interactive flex h-8 max-w-[380px] flex-1 items-center justify-between gap-2 rounded-[var(--radius-control)] border border-hairline bg-input px-2.5 text-left text-xs text-ink-muted hover:border-hairline-strong hover:text-ink-secondary"
    >
      <span className="flex min-w-0 items-center gap-2">
        <Search className="h-3.5 w-3.5 shrink-0 text-syn-cyan" strokeWidth={1.7} aria-hidden="true" />
        <span className="hidden truncate sm:inline">{t.searchPlaceholder}</span>
        <span className="truncate sm:hidden">{lang === 'en' ? 'Search' : 'Buscar'}</span>
      </span>
      <kbd className="hidden shrink-0 rounded border border-hairline bg-canvas px-1.5 py-0.5 font-mono text-[10px] text-ink-muted sm:inline-block">
        ⌘K
      </kbd>
    </button>
  );
}
