'use client';

import { TerminalHeader, TerminalOutput, TerminalPrompt } from './components';
import type { TerminalPanelProps } from './types';
import { useTerminalSession } from './useTerminalSession';

export function TerminalPanel(props: TerminalPanelProps) {
  const session = useTerminalSession(props);

  if (!props.open) return null;

  return (
    <section
      aria-label={props.lang === 'en' ? 'Integrated terminal' : 'Terminal integrado'}
      className="fixed inset-x-0 bottom-[calc(3.75rem+env(safe-area-inset-bottom))] z-20 flex h-60 shrink-0 flex-col border-t border-hairline bg-canvas shadow-2xl md:static md:inset-auto md:z-auto md:h-56 md:shadow-none"
    >
      <TerminalHeader
        lang={props.lang}
        onQuickRun={session.runCommand}
        onClear={session.clearLines}
        onClose={props.onClose}
      />
      <div
        ref={session.scrollRef}
        onClick={() => {
          if (window.getSelection()?.toString()) return;
          session.inputRef.current?.focus();
        }}
        className="breu-scroll flex-1 cursor-text overflow-y-auto px-3.5 py-2.5"
      >
        <TerminalOutput lines={session.lines} lang={props.lang} />
        <TerminalPrompt
          lang={props.lang}
          value={session.input}
          inputRef={session.inputRef}
          onChange={session.setInput}
          onKeyDown={session.handleKeyDown}
        />
      </div>
    </section>
  );
}
