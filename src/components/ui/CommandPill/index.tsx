'use client';

import { Terminal } from 'lucide-react';
import { CopyButton } from '@/components/ui/CopyButton';
import type { CommandPillProps } from './types';

export function CommandPill({
  command,
  lang,
  iconColorClass = 'text-syn-green',
  fullWidth = false,
}: CommandPillProps) {
  return (
    <div
      className={`flex h-10 items-center justify-between gap-2.5 rounded-[var(--radius-control)] border border-hairline bg-canvas pl-3 pr-1.5 font-mono text-xs ${
        fullWidth ? 'w-full' : ''
      }`}
    >
      <div className="flex min-w-0 items-center gap-2">
        <Terminal className={`h-3.5 w-3.5 shrink-0 ${iconColorClass}`} strokeWidth={1.7} aria-hidden="true" />
        <span className="truncate text-ink">{command}</span>
      </div>
      <CopyButton value={command} lang={lang} className="shrink-0 py-1 text-[11px]" />
    </div>
  );
}
