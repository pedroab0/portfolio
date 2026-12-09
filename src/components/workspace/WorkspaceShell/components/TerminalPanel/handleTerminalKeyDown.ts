import type { KeyboardEvent } from 'react';
import { autocompleteTerminalInput } from '@/lib/terminal';
import type { DynamicProject } from '@/types/projects';
import type { WorkspaceFileMeta } from '@/types/workspace';

interface TerminalKeyDownParams {
  e: KeyboardEvent<HTMLInputElement>;
  input: string;
  history: string[];
  historyIdx: number;
  files: readonly WorkspaceFileMeta[];
  projects: readonly DynamicProject[];
  setInput: (value: string) => void;
  setHistoryIdx: (idx: number) => void;
  runCommand: (raw: string) => void;
  clearLines: () => void;
  onClose: () => void;
}

/** Handles Enter, non-trapping Tab autocomplete, Ctrl+L, Escape, and Up/Down history. */
export function handleTerminalKeyDown({
  e,
  input,
  history,
  historyIdx,
  files,
  projects,
  setInput,
  setHistoryIdx,
  runCommand,
  clearLines,
  onClose,
}: TerminalKeyDownParams): void {
  if (e.nativeEvent.isComposing) return;

  if (e.key === 'Enter') {
    e.preventDefault();
    runCommand(input);
    return;
  }

  if (e.key === 'Tab' && !e.shiftKey) {
    const completed = autocompleteTerminalInput(input, files, projects);
    if (completed !== input) {
      e.preventDefault();
      setInput(completed);
    }
    return;
  }

  if (e.key.toLowerCase() === 'l' && e.ctrlKey) {
    e.preventDefault();
    clearLines();
    return;
  }

  if (e.key === 'Escape') {
    e.preventDefault();
    onClose();
    return;
  }

  if (e.key === 'ArrowUp' && history.length > 0) {
    e.preventDefault();
    const idx = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
    setHistoryIdx(idx);
    setInput(history[idx]);
  } else if (e.key === 'ArrowDown' && historyIdx !== -1) {
    e.preventDefault();
    const idx = historyIdx + 1;
    setHistoryIdx(idx >= history.length ? -1 : idx);
    setInput(idx >= history.length ? '' : history[idx]);
  }
}
