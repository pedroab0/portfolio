'use client';

import { useEffect, useRef } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { PROFILE } from '@/data/workspace';
import type { ContactShellPreviewProps } from './types';
import { CONTACT_SHELL_COMMANDS, useContactShell } from './useContactShell';

export function ContactShellPreview(props: ContactShellPreviewProps) {
  const { lang } = props;
  const shell = useContactShell(props);
  const preRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    if (preRef.current) {
      preRef.current.scrollTop = preRef.current.scrollHeight;
    }
  }, [shell.entries.length]);

  return (
    <div className="glass-panel overflow-hidden rounded-[var(--radius-panel)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-chrome px-4 py-2 text-xs text-ink-muted">
        <span className="font-mono">zsh / breu.zsh-theme</span>
        <div className="flex flex-wrap items-center gap-1.5">
          {CONTACT_SHELL_COMMANDS.map((cmd) => (
            <button
              key={cmd.id}
              type="button"
              onClick={() => void shell.runAction(cmd.id)}
              className="ui-interactive inline-flex items-center gap-1 rounded border border-hairline bg-panel px-2 py-0.5 font-mono text-[11px] text-ink-secondary hover:border-syn-green/60 hover:text-syn-green"
            >
              <Play className="h-2.5 w-2.5 text-syn-green" strokeWidth={2} aria-hidden="true" />
              <span>{cmd.label}</span>
            </button>
          ))}
          {shell.entries.length > 0 && (
            <button
              type="button"
              onClick={shell.clear}
              aria-label={lang === 'en' ? 'Reset shell output' : 'Limpar saída do shell'}
              className="ui-interactive rounded p-1 text-ink-dim hover:text-ink"
            >
              <RotateCcw className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <pre
        ref={preRef}
        aria-live="polite"
        className="breu-scroll max-h-72 overflow-x-auto overflow-y-auto bg-canvas p-4 font-mono text-xs leading-6"
      >
        <code>
          <span className="text-syn-green">➜</span>{' '}
          <span className="text-syn-cyan">~/pedroab0</span>{' '}
          <span className="text-syn-pink">[main]</span>{' '}
          <span className="text-ink">./contact.sh --status</span>
          {'\n'}
          <span className="text-syn-comment"># {PROFILE.availability[lang]}</span>
          {'\n'}
          <span className="text-syn-cyan">MAIL</span>
          <span className="text-syn-pink">=</span>
          <span className="text-syn-yellow">&quot;{PROFILE.email}&quot;</span>
          {'\n'}
          <span className="text-syn-cyan">GITHUB</span>
          <span className="text-syn-pink">=</span>
          <span className="text-syn-yellow">&quot;{PROFILE.githubUrl}&quot;</span>
          {'\n'}
          <span className="text-syn-cyan">LINKEDIN</span>
          <span className="text-syn-pink">=</span>
          <span className="text-syn-yellow">&quot;{PROFILE.linkedinUrl}&quot;</span>

          {shell.entries.map((entry) => (
            <span key={entry.id}>
              {'\n\n'}
              <span className="text-syn-green">➜</span>{' '}
              <span className="text-syn-cyan">~/pedroab0</span>{' '}
              <span className="text-syn-pink">[main]</span>{' '}
              <span className="text-ink">{entry.command}</span>
              {entry.output.map((line, i) => (
                <span key={i} className={`block ${entry.ok ? 'text-syn-green' : 'text-syn-red'}`}>
                  {line}
                </span>
              ))}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
