'use client';

import { useRef } from 'react';
import { X } from 'lucide-react';
import { UI_COPY } from '@/data/workspace';
import { useNativeModalDialog } from '@/lib/dialog';
import type { MobileDrawerProps } from './types';

export function MobileDrawer({ lang, open, onClose, explorerTree }: MobileDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const t = UI_COPY[lang];

  useNativeModalDialog(dialogRef, open, onClose);

  return (
    <dialog
      ref={dialogRef}
      id="mobile-explorer-drawer"
      aria-label={t.explorer}
      closedby="any"
      className="breu-drawer md:hidden"
    >
      <div className="glass-dialog flex h-full w-full flex-col border-r border-hairline">
        <div className="flex h-12 shrink-0 items-center justify-between border-b border-hairline px-4">
          <span className="text-xs font-medium text-ink">pedroab0 / {t.explorer}</span>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={t.close}
            className="ui-interactive inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-control)] border border-hairline text-ink-muted hover:text-ink"
          >
            <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
        {explorerTree}
      </div>
    </dialog>
  );
}
