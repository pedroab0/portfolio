'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import type { RecommendationCardProps } from './types';

export function RecommendationCard({
  recommendation: rec,
  lang,
  expanded,
  onToggleExpand,
}: RecommendationCardProps) {
  return (
    <article className="glass-panel space-y-3.5 rounded-[var(--radius-panel)] p-5">
      <header className="flex flex-wrap items-start justify-between gap-2 border-b border-hairline-subtle pb-3">
        <div className="space-y-0.5">
          <h2 className="text-base font-semibold text-ink">{rec.author}</h2>
          <p className="text-xs text-ink-secondary">
            {rec.role}, {rec.company}
          </p>
          <p className="text-xs text-syn-pink">{rec.relationship[lang]}</p>
        </div>
        <span className="tnum font-mono text-xs text-ink-muted">{rec.date[lang]}</span>
      </header>

      {expanded ? (
        <blockquote className="space-y-2.5 text-sm leading-relaxed text-ink-secondary">
          {rec.fullText[lang].map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </blockquote>
      ) : (
        <blockquote className="text-sm leading-relaxed text-ink-secondary">
          &ldquo;{rec.excerpt[lang]}&rdquo;
        </blockquote>
      )}

      <div>
        <button
          type="button"
          onClick={onToggleExpand}
          aria-expanded={expanded}
          className="ui-interactive inline-flex items-center gap-1.5 text-xs font-medium text-syn-cyan hover:underline"
        >
          <span>
            {expanded
              ? lang === 'en'
                ? 'Show summary'
                : 'Mostrar resumo'
              : lang === 'en'
                ? 'Read full recommendation'
                : 'Ler recomendação completa'}
          </span>
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>
    </article>
  );
}
