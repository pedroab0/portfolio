import type { PaletteFooterProps } from './types';

export function PaletteFooter({ lang }: PaletteFooterProps) {
  const isEn = lang === 'en';
  return (
    <div className="chrome-noselect flex flex-wrap items-center justify-between gap-2 border-t border-hairline bg-chrome px-4 py-2 text-[11px] text-ink-muted">
      <div className="flex items-center gap-3">
        <span><kbd className="font-mono">↑↓</kbd> {isEn ? 'navigate' : 'navegar'}</span>
        <span><kbd className="font-mono">↵</kbd> {isEn ? 'select' : 'abrir'}</span>
        <span><kbd className="font-mono">esc</kbd> {isEn ? 'close' : 'fechar'}</span>
      </div>
      <div className="flex items-center gap-2.5 text-ink-dim">
        <span><kbd className="font-mono">&gt;</kbd> {isEn ? 'actions' : 'ações'}</span>
        <span><kbd className="font-mono">@</kbd> skills</span>
      </div>
    </div>
  );
}
