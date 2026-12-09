'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { RECOMMENDATIONS } from '@/data/workspace';
import type { RecommendationSpotlightProps } from './types';

export function RecommendationSpotlight({ lang, onOpenFile }: RecommendationSpotlightProps) {
  const [index, setIndex] = useState(0);
  const current = RECOMMENDATIONS[index];
  const isEn = lang === 'en';

  const prev = () => setIndex((i) => (i - 1 + RECOMMENDATIONS.length) % RECOMMENDATIONS.length);
  const next = () => setIndex((i) => (i + 1) % RECOMMENDATIONS.length);

  return (
    <section
      aria-label={isEn ? 'Peer recommendations' : 'Recomendações de colegas e gestores'}
      className="flex flex-col space-y-2.5 lg:col-span-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xs font-medium text-ink-secondary">
          {isEn ? 'From colleagues' : 'De quem trabalhou junto'}
        </h2>
        <button
          type="button"
          onClick={() => onOpenFile('recommendations.md')}
          className="ui-interactive font-mono text-xs text-syn-pink hover:underline"
        >
          recommendations.md
        </button>
      </div>

      <div className="glass-panel flex flex-1 flex-col justify-between gap-3 rounded-[var(--radius-panel)] p-3.5">
        <div aria-live="polite" className="flex items-start gap-2">
          <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-syn-pink" strokeWidth={1.75} aria-hidden="true" />
          <blockquote className="line-clamp-3 text-xs leading-relaxed text-ink-secondary">
            &ldquo;{current.excerpt[lang]}&rdquo;
          </blockquote>
        </div>

        <div className="flex items-end justify-between gap-2 border-t border-hairline-subtle pt-2">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-ink">{current.author}</p>
            <p className="truncate text-[11px] text-ink-muted">
              {current.role}, {current.company}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <span className="tnum mr-1 font-mono text-[11px] text-ink-dim">
              {index + 1}/{RECOMMENDATIONS.length}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label={isEn ? 'Previous recommendation' : 'Recomendação anterior'}
              className="ui-interactive inline-flex h-7 w-7 items-center justify-center rounded border border-hairline bg-canvas text-ink-muted hover:border-hairline-strong hover:text-ink"
            >
              <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={isEn ? 'Next recommendation' : 'Próxima recomendação'}
              className="ui-interactive inline-flex h-7 w-7 items-center justify-center rounded border border-hairline bg-canvas text-ink-muted hover:border-hairline-strong hover:text-ink"
            >
              <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
