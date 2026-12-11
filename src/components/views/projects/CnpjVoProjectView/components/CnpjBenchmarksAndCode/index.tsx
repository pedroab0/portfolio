'use client';

import { useState, type KeyboardEvent } from 'react';
import { CNPJ_BENCHMARKS, CNPJ_SNIPPETS, type CnpjSnippetTab } from '@/data/workspace';
import { CodeSnippetPanel } from '@/components/ui/CodeSnippetPanel';
import type { CnpjBenchmarksAndCodeProps } from './types';

const CODE_TABS: Array<{ id: CnpjSnippetTab; label: string }> = [
  { id: 'vo', label: 'value-object.ts' },
  { id: 'react', label: 'react-mask.tsx' },
  { id: 'utils', label: 'utils.ts' },
  { id: 'zod', label: 'zod-schema.ts' },
];

export function CnpjBenchmarksAndCode({ lang }: CnpjBenchmarksAndCodeProps) {
  const [tab, setTab] = useState<CnpjSnippetTab>('vo');

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setTab(CODE_TABS[(index + 1) % CODE_TABS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setTab(CODE_TABS[(index - 1 + CODE_TABS.length) % CODE_TABS.length].id);
    }
  }

  return (
    <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
      <section className="glass-panel space-y-4 rounded-[var(--radius-panel)] p-5 lg:col-span-5">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-mono text-xs font-medium text-ink-secondary">
            {lang === 'en' ? 'Verified benchmarks (500k runs)' : 'Benchmarks verificados (500k execuções)'}
          </h2>
          <span className="font-mono text-[11px] text-syn-orange">Node.js</span>
        </div>

        <div className="space-y-3">
          {CNPJ_BENCHMARKS.map((row) => (
            <div key={row.label} className="space-y-1">
              <div className="flex items-baseline justify-between gap-2 font-mono text-xs">
                <span className="truncate text-ink-secondary">{row.label}</span>
                <span className="tnum shrink-0 font-medium text-syn-orange">{row.ops}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-canvas">
                  <div style={{ width: `${row.pct}%` }} className="h-full rounded-full bg-syn-orange" />
                </div>
                <span className="tnum w-14 text-right font-mono text-[10px] text-ink-dim">
                  {row.timeMs}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="border-t border-hairline pt-3 text-xs leading-relaxed text-ink-muted">
          {lang === 'en'
            ? 'Zod schema runs pre-flight string validation before constructing the VO, avoiding GC overhead on invalid form input.'
            : 'O schema Zod valida a string antes de instanciar o VO, evitando overhead de GC em entradas inválidas de formulário.'}
        </p>
      </section>

      <div className="lg:col-span-7">
        <CodeSnippetPanel
          code={CNPJ_SNIPPETS[tab]}
          lang={lang}
          headerSlot={
            <div
              className="flex flex-wrap gap-1"
              role="tablist"
              aria-label={lang === 'en' ? 'cnpj-vo code examples' : 'Exemplos de código cnpj-vo'}
            >
              {CODE_TABS.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === item.id}
                  tabIndex={tab === item.id ? 0 : -1}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  onClick={() => setTab(item.id)}
                  className={`ui-interactive rounded px-2.5 py-1 font-mono text-xs ${
                    tab === item.id
                      ? 'bg-panel-active text-syn-orange'
                      : 'text-ink-muted hover:bg-panel-hover hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          }
        />
      </div>
    </div>
  );
}
