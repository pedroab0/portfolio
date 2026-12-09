'use client';

import { PROFILE, UI_COPY } from '@/data/workspace';
import { BranchStatusPopover, MaceioClockBadge, StatusBarControls } from './components';
import type { StatusBarProps } from './types';

export function StatusBar({
  lang,
  activeMeta,
  terminalOpen,
  soundEnabled,
  onToggleTerminal,
  onRunInTerminal,
  onToggleSound,
  onToggleLang,
  onDownloadCv,
}: StatusBarProps) {
  const t = UI_COPY[lang];

  return (
    <footer className="glass-chrome chrome-noselect hidden h-7 shrink-0 items-center justify-between gap-4 border-t border-hairline px-3 font-mono text-[11px] text-ink-muted md:flex">
      <div className="flex min-w-0 items-center gap-3">
        <BranchStatusPopover lang={lang} onRunInTerminal={onRunInTerminal} />

        <span className="inline-flex items-center gap-1.5 text-syn-green">
          <span className="h-1.5 w-1.5 rounded-full bg-syn-green" aria-hidden="true" />
          <span>{PROFILE.availability[lang]}</span>
        </span>

        {activeMeta && (
          <span className="hidden truncate text-ink-dim lg:inline">{activeMeta.id}</span>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <span className="hidden xl:inline">{activeMeta?.language ?? 'TypeScript'}</span>
        <span className="text-syn-purple">{t.statusTheme}</span>
        <MaceioClockBadge lang={lang} />
        <StatusBarControls
          lang={lang}
          terminalOpen={terminalOpen}
          soundEnabled={soundEnabled}
          onToggleTerminal={onToggleTerminal}
          onToggleSound={onToggleSound}
          onToggleLang={onToggleLang}
          onDownloadCv={onDownloadCv}
        />
      </div>
    </footer>
  );
}
