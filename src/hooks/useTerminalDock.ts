'use client';

import { useCallback, useRef, useState } from 'react';
import type { SoundCue } from '@/lib/sound';

/** Pending command queued to run as soon as the terminal dock opens. */
export interface PendingTerminalCommand {
  id: number;
  text: string;
}

/**
 * Manages visibility and queued command execution for the integrated IDE terminal dock.
 *
 * @param playCue - Sound cue callback invoked when toggling the dock.
 * @returns Terminal dock open state, toggle/close handlers, and queued command helpers.
 */
export function useTerminalDock(playCue: (cue: SoundCue) => void) {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [pendingCommand, setPendingCommand] = useState<PendingTerminalCommand | null>(null);
  const seqRef = useRef(1);

  const toggleTerminal = useCallback(() => {
    playCue('toggle');
    setTerminalOpen((prev) => !prev);
  }, [playCue]);

  const closeTerminal = useCallback(() => {
    setTerminalOpen(false);
  }, []);

  const runInTerminal = useCallback((command: string) => {
    setTerminalOpen(true);
    setPendingCommand({ id: seqRef.current++, text: command });
  }, []);

  const consumePendingCommand = useCallback(() => {
    setPendingCommand(null);
  }, []);

  return {
    terminalOpen,
    toggleTerminal,
    closeTerminal,
    pendingCommand,
    runInTerminal,
    consumePendingCommand,
  };
}
