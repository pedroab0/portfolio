'use client';

import { Terminal, Trash2, X } from 'lucide-react';
import type { TerminalHeaderProps } from './types';

const QUICK_COMMANDS = ['neofetch', 'cnpj --gen', 'help'] as const;

export function TerminalHeader({ lang, onQuickRun, onClear, onClose }: TerminalHeaderProps) {
  return (
    <div className="chrome-noselect flex h-8 shrink-0 items-center justify-between gap-2 border-b border-hairline bg-chrome px-3">
      <div className="flex items-center gap-2 text-xs text-ink-secondary">
        <Terminal className="h-3.5 w-3.5 text-syn-green" strokeWidth={1.75} aria-hidden="true" />
        <span className="font-medium text-ink">Terminal</span>
        <span className="hidden text-ink-dim sm:inline">zsh</span>
        <span className="hidden text-ink-dim/70 sm:inline">pedroab0@breu-os</span>
      </div>

      <div className="flex items-center gap-1.5">
        <div className="hidden items-center gap-1 sm:flex">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => onQuickRun(cmd)}
              className="ui-interactive rounded border border-hairline bg-panel px-2 py-0.5 font-mono text-[11px] text-ink-muted hover:border-hairline-strong hover:text-syn-cyan"
            >
              {cmd}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onClear}
          aria-label={lang === 'en' ? 'Clear terminal' : 'Limpar terminal'}
          title={lang === 'en' ? 'Clear (Ctrl+L)' : 'Limpar (Ctrl+L)'}
          className="ui-interactive inline-flex h-6 w-6 items-center justify-center rounded text-ink-muted hover:bg-panel-hover hover:text-ink"
        >
          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onClose}
          aria-label={lang === 'en' ? 'Close terminal' : 'Fechar terminal'}
          className="ui-interactive inline-flex h-6 w-6 items-center justify-center rounded text-ink-muted hover:bg-panel-hover hover:text-ink"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
