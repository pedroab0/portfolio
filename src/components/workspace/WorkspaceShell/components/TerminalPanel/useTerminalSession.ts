'use client';

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useWorkspaceCatalog } from '@/hooks/useWorkspaceCatalog';
import { executeTerminalCommand, type TerminalLine } from '@/lib/terminal';
import { handleTerminalKeyDown } from './handleTerminalKeyDown';
import type { TerminalPanelProps } from './types';

const INITIAL_WELCOME_LINE: TerminalLine = { id: 'welcome-0', kind: 'welcome', text: '' };

export function useTerminalSession({
  open,
  lang,
  pendingCommand,
  onConsumePendingCommand,
  onOpenFile,
  onSelectLang,
  onDownloadCv,
  onClose,
  onPlayCue,
}: TerminalPanelProps) {
  const { files, projects, credlySource, breuMeta, skillsCatalog } = useWorkspaceCatalog();
  const [lines, setLines] = useState<TerminalLine[]>([INITIAL_WELCOME_LINE]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const seqRef = useRef(1);
  const lastHandledCommandIdRef = useRef<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const clearLines = useCallback(() => setLines([]), []);

  const runCommand = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();
      if (!trimmed) return;
      const nextId = () => `term-${seqRef.current++}`;
      const result = executeTerminalCommand(trimmed, {
        lang,
        files,
        projects,
        catalogStatus: {
          credlySource,
          breuSource: breuMeta.source,
          skillsCount: skillsCatalog.length,
        },
        openFile: onOpenFile,
        setLang: onSelectLang,
        downloadCv: onDownloadCv,
        clear: clearLines,
        closeTerminal: onClose,
      });

      setHistory((prev) => (prev[prev.length - 1] === trimmed ? prev : [...prev.slice(-39), trimmed]));
      setHistoryIdx(-1);
      setInput('');
      if (!result.silent) onPlayCue(result.cue ?? 'terminal');
      if (result.shouldClear) return;

      const promptLine: TerminalLine = { id: nextId(), kind: 'prompt', text: trimmed };
      const out = result.lines.map((l) => ({ ...l, id: nextId() }));
      setLines((prev) => [...prev.slice(-80), promptLine, ...out]);
    },
    [
      lang, files, projects, credlySource, breuMeta.source, skillsCatalog.length,
      onOpenFile, onSelectLang, onDownloadCv, clearLines, onClose, onPlayCue,
    ]
  );

  useEffect(() => {
    if (!open) return;
    const raf = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(raf);
  }, [open]);

  useEffect(() => {
    if (!open || !pendingCommand) return;
    if (lastHandledCommandIdRef.current === pendingCommand.id) return;
    lastHandledCommandIdRef.current = pendingCommand.id;
    runCommand(pendingCommand.text);
    onConsumePendingCommand();
  }, [open, pendingCommand, runCommand, onConsumePendingCommand]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [lines, open]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) =>
      handleTerminalKeyDown({
        e, input, history, historyIdx, files, projects,
        setInput, setHistoryIdx, runCommand, clearLines, onClose,
      }),
    [input, history, historyIdx, files, projects, runCommand, clearLines, onClose]
  );

  return { lines, input, setInput, runCommand, clearLines, handleKeyDown, scrollRef, inputRef };
}
