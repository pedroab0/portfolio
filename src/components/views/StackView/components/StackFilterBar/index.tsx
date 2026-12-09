'use client';

import { Search, X } from 'lucide-react';
import type { StackFilterBarProps } from './types';

export function StackFilterBar({
  lang,
  query,
  matchCount,
  totalCount,
  onChange,
}: StackFilterBarProps) {
  const isEn = lang === 'en';
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="relative flex-1 sm:max-w-sm">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-dim"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          aria-label={isEn ? 'Filter technologies' : 'Filtrar tecnologias'}
          placeholder={
            isEn
              ? 'Filter stack (e.g. SWR, Next.js, Tailwind)...'
              : 'Filtrar stack (ex: SWR, Next.js, Tailwind)...'
          }
          className="w-full rounded-[var(--radius-control)] border border-hairline bg-input py-1.5 pl-8 pr-8 font-mono text-xs text-ink placeholder:text-ink-dim focus:border-hairline-strong"
        />
        {query && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label={isEn ? 'Clear filter' : 'Limpar filtro'}
            className="ui-interactive absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-ink-muted hover:text-ink"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        )}
      </div>

      <span aria-live="polite" className="tnum font-mono text-xs text-ink-muted">
        {matchCount}/{totalCount} {isEn ? 'tools' : 'ferramentas'}
      </span>
    </div>
  );
}
