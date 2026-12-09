'use client';

import { useEffect } from 'react';

/** Callbacks triggered by global IDE keyboard shortcuts. */
export interface GlobalShortcutHandlers {
  /** Invoked on `Cmd/Ctrl + K` to open or close the command palette. */
  onTogglePalette: () => void;
  /** Invoked on `Cmd/Ctrl + B` to collapse or expand the explorer sidebar. */
  onToggleSidebar: () => void;
  /** Invoked on `Ctrl/Cmd + \`` to toggle the integrated terminal panel. */
  onToggleTerminal: () => void;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

/**
 * Registers global `Cmd/Ctrl + K`, `Cmd/Ctrl + B`, and `Ctrl/Cmd + \`` keyboard shortcuts on `window`.
 *
 * Ignores IME composition events, modified chords (`Alt`/`Shift`), active modal `<dialog>`
 * overlays (except `Cmd/Ctrl + K`), and editable inputs for `Cmd/Ctrl + B`.
 *
 * @param handlers - Shortcut callbacks for toggling the command palette, sidebar, and terminal.
 */
export function useGlobalShortcuts({
  onTogglePalette,
  onToggleSidebar,
  onToggleTerminal,
}: GlobalShortcutHandlers) {
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (
        e.repeat ||
        e.defaultPrevented ||
        e.isComposing ||
        e.altKey ||
        e.shiftKey ||
        !(e.metaKey || e.ctrlKey)
      ) {
        return;
      }
      const key = e.key.toLowerCase();
      if (key === 'k') {
        e.preventDefault();
        onTogglePalette();
        return;
      }
      if (document.querySelector('dialog:modal')) {
        return;
      }
      if (key === 'b') {
        if (isEditableTarget(e.target)) return;
        e.preventDefault();
        onToggleSidebar();
      } else if (e.code === 'Backquote' || key === '`') {
        e.preventDefault();
        onToggleTerminal();
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onTogglePalette, onToggleSidebar, onToggleTerminal]);
}
