'use client';

import { useId, useRef } from 'react';
import { GitBranch, Terminal } from 'lucide-react';
import type { BranchStatusPopoverProps } from './types';

const SHORTCUT_LIST = [
  { keys: '⌘K', label: { en: 'Command palette', pt: 'Paleta de comandos' } },
  { keys: '⌘B', label: { en: 'Toggle explorer', pt: 'Alternar explorer' } },
  { keys: 'Ctrl+`', label: { en: 'Toggle terminal', pt: 'Alternar terminal' } },
] as const;

export function BranchStatusPopover({ lang, onRunInTerminal }: BranchStatusPopoverProps) {
  const popoverId = useId();
  const popoverRef = useRef<HTMLDivElement>(null);
  const isEn = lang === 'en';

  function handleRunNeofetch() {
    popoverRef.current?.hidePopover?.();
    onRunInTerminal('neofetch');
  }

  return (
    <>
      <button
        type="button"
        popoverTarget={popoverId}
        aria-label={isEn ? 'Workspace status and shortcuts' : 'Status do workspace e atalhos'}
        className="breu-status-anchor ui-interactive inline-flex items-center gap-1.5 rounded px-1 py-0.5 text-syn-pink hover:bg-panel-hover"
        title={isEn ? 'Workspace status & shortcuts' : 'Status do workspace e atalhos'}
      >
        <GitBranch className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
        <span>main</span>
      </button>

      <div
        ref={popoverRef}
        id={popoverId}
        popover="auto"
        className="breu-status-popover"
      >
        <div className="glass-dialog w-72 space-y-3 rounded-[var(--radius-panel)] p-3.5 text-left font-sans text-xs">
          <div className="space-y-1 border-b border-hairline pb-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-syn-pink">
                {isEn ? 'On branch main' : 'Na branch main'}
              </span>
              <span className="rounded bg-tint-green px-1.5 py-0.5 font-mono text-[10px] text-syn-green">
                {isEn ? 'clean' : 'limpo'}
              </span>
            </div>
            <p className="text-[11px] text-ink-muted">
              Next.js 16.5 / React 19 / Tailwind v4 / Breu
            </p>
          </div>

          <div className="space-y-1.5">
            <p className="text-[11px] font-medium text-ink-secondary">
              {isEn ? 'Keyboard shortcuts' : 'Atalhos de teclado'}
            </p>
            {SHORTCUT_LIST.map((item) => (
              <div key={item.keys} className="flex items-center justify-between gap-2 text-[11px]">
                <span className="text-ink-muted">{item.label[lang]}</span>
                <kbd className="rounded border border-hairline bg-canvas px-1.5 py-0.5 font-mono text-[10px] text-ink-secondary">
                  {item.keys}
                </kbd>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleRunNeofetch}
            className="ui-interactive flex w-full items-center justify-center gap-1.5 rounded-[var(--radius-control)] border border-hairline bg-panel px-2.5 py-1.5 font-mono text-[11px] text-syn-cyan hover:border-hairline-strong hover:bg-panel-hover"
          >
            <Terminal className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>{isEn ? 'run neofetch' : 'rodar neofetch'}</span>
          </button>
        </div>
      </div>
    </>
  );
}
