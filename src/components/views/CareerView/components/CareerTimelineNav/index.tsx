'use client';

import { CAREER_ENTRIES } from '@/data/workspace';
import type { CareerTimelineNavProps } from './types';

export function CareerTimelineNav({ activeId, lang, onOpenFile }: CareerTimelineNavProps) {
  return (
    <nav aria-label={lang === 'en' ? 'Career timeline' : 'Linha do tempo profissional'}>
      <div className="mb-2 hidden items-center gap-2 px-1 font-mono text-[11px] text-ink-dim sm:flex" aria-hidden="true">
        <span className="text-syn-pink">git log --graph --oneline</span>
        <span className="h-px flex-1 bg-hairline" />
        <span>HEAD -&gt; main</span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {CAREER_ENTRIES.map((job, idx) => {
          const isActive = job.id === activeId;
          return (
            <button
              key={job.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onOpenFile(job.id)}
              className={`ui-interactive flex flex-col gap-1 rounded-[var(--radius-panel)] border px-4 py-3 text-left ${
                isActive
                  ? 'border-syn-cyan bg-panel-active text-ink'
                  : 'border-hairline bg-panel text-ink-secondary hover:border-hairline-strong hover:bg-panel-hover'
              }`}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isActive ? 'bg-syn-cyan' : 'bg-ink-dim'
                    }`}
                    aria-hidden="true"
                  />
                  <span className={isActive ? 'text-syn-yellow' : 'text-ink-dim'}>
                    {job.commitSha.slice(0, 7)}
                  </span>
                  {idx === 0 && <span className="text-syn-pink">(HEAD)</span>}
                </span>
                <span className="tnum text-ink-muted">{job.period[lang]}</span>
              </div>
              <span className="text-sm font-semibold text-ink">{job.company}</span>
              <span className="text-xs text-ink-muted">{job.role[lang]}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
