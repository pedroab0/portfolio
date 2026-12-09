'use client';

import { useState } from 'react';
import { CAREER_ENTRIES } from '@/data/workspace';
import {
  CareerDeliverablesList,
  CareerImpactAndStack,
  CareerMetricsStrip,
  CareerRawLogView,
  CareerTimelineNav,
} from './components';
import type { CareerViewProps } from './types';

export function CareerView({ activeId, lang, onOpenFile }: CareerViewProps) {
  const [mode, setMode] = useState<'formatted' | 'raw'>('formatted');
  const entry = CAREER_ENTRIES.find((c) => c.id === activeId) ?? CAREER_ENTRIES[0];
  if (!entry) return null;

  return (
    <div className="mx-auto w-full max-w-[1060px] space-y-5 px-4 py-6 sm:px-7 sm:py-8">
      <CareerTimelineNav activeId={entry.id} lang={lang} onOpenFile={onOpenFile} />

      <header className="glass-panel space-y-2.5 rounded-[var(--radius-panel)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold tracking-tight text-ink">
            <span>{entry.company}</span>
            <span className="ml-2 text-lg font-normal text-ink-muted">{entry.role[lang]}</span>
          </h1>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="tnum font-mono text-xs text-syn-cyan">
              {entry.period[lang]} ({entry.location[lang]})
            </span>
            <div
              role="group"
              aria-label={lang === 'en' ? 'Display mode' : 'Modo de exibição'}
              className="inline-flex rounded-[var(--radius-control)] border border-hairline bg-canvas p-0.5 text-xs"
            >
              <button
                type="button"
                aria-pressed={mode === 'formatted'}
                onClick={() => setMode('formatted')}
                className={`ui-interactive rounded px-2 py-0.5 ${
                  mode === 'formatted' ? 'bg-panel-active text-ink' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {lang === 'en' ? 'Formatted' : 'Visual'}
              </button>
              <button
                type="button"
                aria-pressed={mode === 'raw'}
                onClick={() => setMode('raw')}
                className={`ui-interactive rounded px-2 py-0.5 font-mono text-[11px] ${
                  mode === 'raw' ? 'bg-panel-active text-syn-pink' : 'text-ink-muted hover:text-ink'
                }`}
              >
                git log
              </button>
            </div>
          </div>
        </div>
        <p className="max-w-[74ch] text-sm leading-relaxed text-ink-secondary">
          {entry.summary[lang]}
        </p>
      </header>

      {mode === 'formatted' ? (
        <>
          <CareerMetricsStrip metrics={entry.metrics} lang={lang} />
          <CareerDeliverablesList deliverables={entry.deliverables} lang={lang} />
          <CareerImpactAndStack impact={entry.impact} stack={entry.stack} lang={lang} />
        </>
      ) : (
        <CareerRawLogView entry={entry} lang={lang} />
      )}
    </div>
  );
}
