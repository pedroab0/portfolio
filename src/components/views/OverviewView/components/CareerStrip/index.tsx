'use client';

import { CAREER_ENTRIES, UI_COPY } from '@/data/workspace';
import type { CareerStripProps } from './types';

export function CareerStrip({ lang, onOpenFile }: CareerStripProps) {
  const t = UI_COPY[lang];

  return (
    <section className="flex flex-col space-y-2.5 lg:col-span-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xs font-medium text-ink-secondary">{t.careerHighlights}</h2>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenFile('education.md')}
            className="ui-interactive font-mono text-xs text-syn-blue hover:underline"
          >
            education.md
          </button>
          <button
            type="button"
            onClick={() => onOpenFile('stack.json')}
            className="ui-interactive font-mono text-xs text-syn-yellow hover:underline"
          >
            stack.json
          </button>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
        {CAREER_ENTRIES.map((job, idx) => (
          <button
            key={job.id}
            type="button"
            onClick={() => onOpenFile(job.id)}
            className="glass-panel ui-interactive group flex flex-col justify-between gap-2 rounded-[var(--radius-panel)] p-3.5 text-left hover:border-hairline-strong hover:bg-panel-hover active:translate-y-px"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-1 font-mono text-[11px]">
                <span className="text-syn-yellow">
                  {job.commitSha.slice(0, 7)}
                  {idx === 0 && <span className="ml-1 text-syn-pink">HEAD</span>}
                </span>
                <span className="tnum text-ink-muted">{job.period[lang]}</span>
              </div>
              <span className="block text-sm font-semibold text-ink group-hover:text-syn-cyan">
                {job.company}
              </span>
              <p className="text-xs text-ink-secondary">{job.role[lang]}</p>
            </div>
            <span className="tnum inline-block self-start rounded border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-muted">
              {job.badge[lang]}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
