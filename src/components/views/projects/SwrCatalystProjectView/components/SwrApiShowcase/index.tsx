'use client';

import { useState, type KeyboardEvent } from 'react';
import { SWR_API_SURFACE, SWR_SNIPPETS, type SwrSnippetTab } from '@/data/workspace';
import { CodeSnippetPanel } from '@/components/ui/CodeSnippetPanel';
import { SWR_CATEGORY_STYLE, SWR_SHOWCASE_TABS, type SwrApiShowcaseProps } from './types';

export function SwrApiShowcase({ lang }: SwrApiShowcaseProps) {
  const [tab, setTab] = useState<SwrSnippetTab>('crud');

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setTab(SWR_SHOWCASE_TABS[(index + 1) % SWR_SHOWCASE_TABS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setTab(SWR_SHOWCASE_TABS[(index - 1 + SWR_SHOWCASE_TABS.length) % SWR_SHOWCASE_TABS.length].id);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="space-y-3 lg:col-span-5">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-mono text-xs font-medium text-ink-secondary">
            {lang === 'en' ? 'Exported API surface' : 'API exportada'}
          </h2>
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
            <span>v0.3.2</span>
            <span className="rounded border border-hairline bg-panel px-1.5 py-0.5 text-ink-dim">
              0 deps
            </span>
          </div>
        </div>

        {SWR_API_SURFACE.map((entry) => (
          <article
            key={entry.symbol}
            className="glass-panel space-y-1.5 rounded-[var(--radius-panel)] p-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-mono text-xs font-semibold text-ink">{entry.symbol}</h3>
              <span
                className={`rounded px-1.5 py-0.5 text-[11px] font-medium ${SWR_CATEGORY_STYLE[entry.category]}`}
              >
                {entry.category}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-ink-muted">{entry.summary[lang]}</p>
          </article>
        ))}

        <div className="glass-panel flex items-center justify-between rounded-[var(--radius-panel)] px-4 py-2.5 text-xs text-ink-muted">
          <span>{lang === 'en' ? 'Peer dependencies' : 'Dependências peer'}</span>
          <div className="flex items-center gap-2 font-mono text-ink">
            <span>react 18/19</span>
            <span className="text-ink-dim">/</span>
            <span>swr 2+</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <CodeSnippetPanel
          code={SWR_SNIPPETS[tab]}
          lang={lang}
          headerSlot={
            <div
              className="flex flex-wrap gap-1"
              role="tablist"
              aria-label={lang === 'en' ? 'swr-catalyst code examples' : 'Exemplos de código swr-catalyst'}
            >
              {SWR_SHOWCASE_TABS.map((item, index) => (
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
                      ? 'bg-panel-active text-syn-green'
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
