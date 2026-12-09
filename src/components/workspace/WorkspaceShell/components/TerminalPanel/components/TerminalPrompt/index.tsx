'use client';

import type { TerminalPromptProps } from './types';

export function TerminalPrompt({ lang, value, inputRef, onChange, onKeyDown }: TerminalPromptProps) {
  return (
    <div className="flex items-center gap-1.5 rounded px-1 py-0.5 pt-1 font-mono text-xs focus-within:ring-2 focus-within:ring-syn-cyan">
      <span className="shrink-0 text-syn-green" aria-hidden="true">
        ➜
      </span>
      <span className="shrink-0 text-syn-cyan">~/pedroab0</span>
      <span className="hidden shrink-0 text-syn-pink sm:inline">[main]</span>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label={lang === 'en' ? 'Terminal command input' : 'Entrada de comandos do terminal'}
        placeholder={lang === 'en' ? 'type a command (help)...' : 'digite um comando (help)...'}
        className="w-full min-w-0 bg-transparent font-mono text-xs text-ink placeholder:text-ink-dim focus:outline-none"
      />
    </div>
  );
}
