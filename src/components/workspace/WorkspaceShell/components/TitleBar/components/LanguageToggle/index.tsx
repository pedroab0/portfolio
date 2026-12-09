'use client';

import type { Lang } from '@/data/workspace';
import type { LanguageToggleProps } from './types';

const LANG_OPTIONS: Array<{ value: Lang; label: string }> = [
  { value: 'en', label: 'EN' },
  { value: 'pt', label: 'PT' },
];

export function LanguageToggle({ lang, onSelectLang }: LanguageToggleProps) {
  return (
    <div
      role="group"
      aria-label={lang === 'en' ? 'Language switcher' : 'Seletor de idioma'}
      className="inline-flex h-8 items-center rounded-[var(--radius-control)] border border-hairline bg-canvas p-0.5 font-mono text-[11px]"
    >
      {LANG_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onSelectLang(option.value)}
          aria-pressed={lang === option.value}
          className={`ui-interactive rounded px-2 py-1 ${
            lang === option.value
              ? 'bg-panel-active font-medium text-ink'
              : 'text-ink-muted hover:text-ink'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
