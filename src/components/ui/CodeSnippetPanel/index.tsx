'use client';

import { CopyButton } from '@/components/ui/CopyButton';
import type { CodeSnippetPanelProps } from './types';

export function CodeSnippetPanel({ title, code, lang, headerSlot }: CodeSnippetPanelProps) {
  return (
    <div className="glass-panel flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-panel)]">
      <div className="flex items-center justify-between gap-2 border-b border-hairline px-4 py-2.5">
        {headerSlot ?? <span className="font-mono text-xs text-ink-secondary">{title}</span>}
        <CopyButton value={code} lang={lang} className="py-1 text-[11px]" />
      </div>

      <pre className="breu-scroll flex-1 overflow-x-auto bg-canvas p-4 font-mono text-xs leading-6 text-ink">
        <code>
          {code.split('\n').map((line, idx) => (
            <span key={idx} className="flex">
              <span
                aria-hidden="true"
                className="tnum mr-4 w-5 shrink-0 select-none text-right text-line-number"
              >
                {idx + 1}
              </span>
              <span className={line.trim().startsWith('//') ? 'text-syn-comment' : 'text-ink'}>
                {line}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
