'use client';

import { useState } from 'react';
import {
  BREU_INSPECTOR_LANGUAGES,
  BREU_INSPECTOR_SNIPPETS,
  type BreuInspectorLang,
} from '@/data/workspace';
import { TokenInspectorFooter } from './components';
import { TOKEN_TEXT_CLASS, type BreuTokenInspectorProps } from './types';

export function BreuTokenInspector({
  lang,
  activeToken,
  lockedToken,
  onClearLock,
}: BreuTokenInspectorProps) {
  const [snippetLang, setSnippetLang] = useState<BreuInspectorLang>('TSX');
  const lines = BREU_INSPECTOR_SNIPPETS[snippetLang];
  const isBgFocus = activeToken === '*BG';

  return (
    <section className="glass-panel overflow-hidden rounded-[var(--radius-panel)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-chrome px-4 py-2">
        <h2 className="font-mono text-xs font-medium text-ink-secondary">
          {lang === 'en' ? 'Live token inspector' : 'Inspetor de tokens ao vivo'}
        </h2>
        <div
          role="group"
          aria-label={lang === 'en' ? 'Inspector code language' : 'Linguagem do inspetor'}
          className="flex items-center gap-1"
        >
          {BREU_INSPECTOR_LANGUAGES.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={snippetLang === item}
              onClick={() => setSnippetLang(item)}
              className={`ui-interactive rounded px-2 py-0.5 font-mono text-[11px] ${
                snippetLang === item ? 'bg-panel-active text-syn-purple' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <pre
        className={`breu-scroll overflow-x-auto bg-canvas p-4 font-mono text-xs leading-6 transition-colors ${
          isBgFocus ? 'ring-1 ring-inset ring-syn-cyan/60' : ''
        }`}
      >
        <code>
          {lines.map((spans, lineIdx) => (
            <span key={lineIdx} className="flex gap-4">
              <span
                aria-hidden="true"
                className="tnum w-4 shrink-0 select-none text-right text-line-number"
              >
                {lineIdx + 1}
              </span>
              <span>
                {spans.map((span, spanIdx) => {
                  const colorCls = span.token ? TOKEN_TEXT_CLASS[span.token] : 'text-ink';
                  const isMatch = activeToken && !isBgFocus && span.token === activeToken;
                  const isDimmed = activeToken && !isBgFocus && span.token !== activeToken;
                  return (
                    <span
                      key={spanIdx}
                      className={`${colorCls} transition-opacity duration-150 ${isDimmed ? 'opacity-25' : ''} ${
                        isMatch ? 'rounded bg-panel-active ring-1 ring-inset ring-syn-cyan/60' : ''
                      }`}
                    >
                      {span.text}
                    </span>
                  );
                })}
              </span>
            </span>
          ))}
        </code>
      </pre>

      <TokenInspectorFooter
        lang={lang}
        activeToken={activeToken}
        lockedToken={lockedToken}
        onClearLock={onClearLock}
      />
    </section>
  );
}
