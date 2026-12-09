'use client';

import { Search, X } from 'lucide-react';
import { UI_COPY } from '@/data/workspace';
import type { PaletteSearchBarProps } from './types';

export function PaletteSearchBar({
  lang,
  titleId,
  inputId,
  listboxId,
  hasResults,
  activeOptionId,
  inputRef,
  query,
  onQueryChange,
  onKeyDown,
  onClose,
}: PaletteSearchBarProps) {
  const t = UI_COPY[lang];

  return (
    <div className="flex items-center gap-3 border-b border-hairline px-4 py-3 focus-within:ring-2 focus-within:ring-inset focus-within:ring-syn-cyan">
      <h2 id={titleId} className="sr-only">
        {t.paletteTitle}
      </h2>
      <Search className="h-4 w-4 shrink-0 text-syn-cyan" strokeWidth={1.7} aria-hidden="true" />
      <label htmlFor={inputId} className="sr-only">
        {t.paletteInputLabel}
      </label>
      <input
        ref={inputRef}
        id={inputId}
        type="search"
        role="combobox"
        aria-expanded={hasResults}
        aria-controls={listboxId}
        aria-autocomplete="list"
        aria-activedescendant={activeOptionId}
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder={t.palettePlaceholder}
        className="w-full bg-transparent font-sans text-sm text-ink placeholder:text-ink-dim focus:outline-none"
      />
      <button
        type="button"
        onClick={onClose}
        aria-label={t.close}
        className="ui-interactive inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-hairline text-ink-muted hover:border-hairline-strong hover:bg-panel-hover hover:text-ink"
      >
        <X className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
}
