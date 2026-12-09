'use client';

import { UI_COPY } from '@/data/workspace';
import type { EmptyWorkspaceProps } from './types';

export function EmptyWorkspace({
  lang,
  onOpenOverview,
  onOpenPalette,
}: EmptyWorkspaceProps) {
  const t = UI_COPY[lang];

  return (
    <div className="flex h-full min-h-[360px] flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-mono text-sm font-medium text-ink">{t.emptyTitle}</p>
      <p className="max-w-sm text-xs text-ink-muted">{t.emptySubtitle}</p>
      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={onOpenOverview}
          className="ui-interactive rounded-[var(--radius-control)] bg-ink px-3.5 py-2 font-mono text-xs font-medium text-ink-inverse hover:opacity-90"
        >
          {t.openOverview}
        </button>
        <button
          type="button"
          onClick={onOpenPalette}
          className="ui-interactive rounded-[var(--radius-control)] border border-hairline bg-panel px-3.5 py-2 font-mono text-xs text-ink-secondary hover:border-hairline-strong hover:text-ink"
        >
          {t.openPalette}
        </button>
      </div>
    </div>
  );
}
