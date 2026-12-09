'use client';

import { useCallback, useEffect, useId, useMemo, useRef } from 'react';
import { UI_COPY } from '@/data/workspace';
import { useWorkspaceCatalog } from '@/hooks/useWorkspaceCatalog';
import { useNativeModalDialog } from '@/lib/dialog';
import { buildPaletteItems } from './buildItems';
import { PaletteFooter, PaletteGroup, PaletteSearchBar } from './components';
import type { CommandPaletteProps } from './types';
import { usePaletteNavigation } from './usePaletteNavigation';

export function CommandPalette(props: CommandPaletteProps) {
  const { open, onClose, lang } = props;
  const { files } = useWorkspaceCatalog();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const inputId = useId();
  const listboxId = useId();
  const t = UI_COPY[lang];
  const closeDialog = useCallback(() => dialogRef.current?.close(), []);

  const items = useMemo(
    () => buildPaletteItems({ ...props, files, closeDialog }),
    [
      props.lang, props.soundEnabled, props.onSelectFile, props.onSelectSkill,
      props.onToggleLang, props.onToggleSidebar, props.onToggleTerminal,
      props.onRunInTerminal, props.onToggleSound, props.onDownloadCv,
      props.onNotify, files, closeDialog,
    ]
  );

  const nav = usePaletteNavigation(items);
  const handleAfterOpen = useCallback(() => {
    nav.reset();
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [nav.reset]);

  useNativeModalDialog(dialogRef, open, onClose, handleAfterOpen);

  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector<HTMLElement>('[data-palette-active="true"]')
      ?.scrollIntoView({ block: 'nearest' });
  }, [open, nav.safeIndex, nav.query]);

  return (
    <dialog ref={dialogRef} aria-labelledby={titleId} className="breu-modal" closedby="any">
      <div className="glass-dialog overflow-hidden rounded-[var(--radius-window)]">
        <PaletteSearchBar
          lang={lang}
          titleId={titleId}
          inputId={inputId}
          listboxId={listboxId}
          hasResults={nav.filtered.length > 0}
          activeOptionId={nav.activeOptionId}
          inputRef={inputRef}
          query={nav.query}
          onQueryChange={nav.updateQuery}
          onKeyDown={nav.handleKeyDown}
          onClose={closeDialog}
        />
        <div
          ref={listRef}
          id={listboxId}
          role="listbox"
          aria-label={t.paletteTitle}
          className="breu-scroll max-h-[min(420px,62dvh)] overflow-y-auto p-2"
        >
          {nav.filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-ink-muted">{t.paletteNoResults}</p>
          ) : (
            <>
              <PaletteGroup label={t.paletteFiles} items={nav.fileMatches} startIndex={0} activeIndex={nav.safeIndex} isMonoTitle onHoverIndex={nav.setActiveIndex} />
              <PaletteGroup label={t.paletteActions} items={nav.actionMatches} startIndex={nav.actionOffset} activeIndex={nav.safeIndex} onHoverIndex={nav.setActiveIndex} />
              <PaletteGroup label={t.paletteSkills} items={nav.skillMatches} startIndex={nav.skillOffset} activeIndex={nav.safeIndex} isMonoTitle onHoverIndex={nav.setActiveIndex} />
            </>
          )}
        </div>
        <PaletteFooter lang={lang} />
      </div>
    </dialog>
  );
}
