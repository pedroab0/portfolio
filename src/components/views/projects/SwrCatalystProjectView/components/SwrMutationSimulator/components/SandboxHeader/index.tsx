'use client';

import { RotateCcw } from 'lucide-react';
import type { SandboxHeaderProps } from './types';

export function SandboxHeader({ lang, mode, isMutating, onChangeMode, onReset }: SandboxHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-4 py-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="font-mono text-xs font-medium text-ink-secondary">
          {lang === 'en' ? 'Live swr-catalyst sandbox' : 'Sandbox real com swr-catalyst'}
        </h2>
        <span className="rounded border border-hairline bg-tint-green px-2 py-0.5 font-mono text-[11px] text-syn-green">
          swr-catalyst@0.3.2
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <div
          role="group"
          aria-label={lang === 'en' ? 'Network response mode' : 'Modo de resposta da rede'}
          className="flex rounded-[var(--radius-control)] border border-hairline bg-canvas p-0.5 text-[11px]"
        >
          <button
            type="button"
            aria-pressed={mode === 'happy'}
            onClick={() => onChangeMode('happy')}
            className={`ui-interactive rounded px-2 py-0.5 ${
              mode === 'happy' ? 'bg-tint-green text-syn-green' : 'text-ink-muted hover:text-ink'
            }`}
          >
            {lang === 'en' ? 'Happy path' : 'Sucesso'}
          </button>
          <button
            type="button"
            aria-pressed={mode === 'network-error'}
            onClick={() => onChangeMode('network-error')}
            className={`ui-interactive rounded px-2 py-0.5 ${
              mode === 'network-error'
                ? 'bg-tint-red text-syn-red'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {lang === 'en' ? 'Simulate error (rollback)' : 'Simular erro (rollback)'}
          </button>
        </div>

        <button
          type="button"
          disabled={isMutating}
          onClick={onReset}
          className="ui-interactive inline-flex items-center gap-1 rounded-[var(--radius-control)] border border-hairline bg-panel px-2 py-1 font-mono text-[11px] text-ink-muted hover:border-hairline-strong hover:text-ink"
        >
          <RotateCcw className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
          <span>resetCache()</span>
        </button>
      </div>
    </div>
  );
}
