import { UI_COPY } from '@/data/workspace';
import type { ExplorerSidebarProps } from './types';

export function ExplorerSidebar({ lang, fileCount, children }: ExplorerSidebarProps) {
  const t = UI_COPY[lang];

  return (
    <aside
      aria-label={t.explorer}
      className="glass-chrome hidden w-[232px] shrink-0 flex-col border-r border-hairline md:flex"
    >
      <div className="chrome-noselect flex h-9 items-center justify-between border-b border-hairline-subtle px-3.5">
        <span className="text-xs font-medium text-ink-muted">{t.explorer}</span>
        <span className="font-mono text-[11px] text-ink-dim">
          {fileCount} {lang === 'en' ? 'files' : 'arquivos'}
        </span>
      </div>
      {children}
    </aside>
  );
}
