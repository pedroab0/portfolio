'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ViewHeader } from '@/components/ui/ViewHeader';
import { PROFILE, RECOMMENDATIONS } from '@/data/workspace';
import { RecommendationCard } from './components';
import type { RecommendationsViewProps } from './types';

export function RecommendationsView({ lang }: RecommendationsViewProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="mx-auto w-full max-w-[1060px] space-y-6 px-4 py-6 sm:px-7 sm:py-8">
      <ViewHeader
        path="recommendations.md"
        pathColorClass="text-syn-pink"
        title={lang === 'en' ? 'Recommendations' : 'Recomendações'}
        description={
          lang === 'en'
            ? 'Public recommendations imported from LinkedIn, written by directors, tech leads, and engineering peers (translated from Portuguese originals).'
            : 'Recomendações públicas importadas do LinkedIn, escritas por diretores, tech leads e colegas de engenharia.'
        }
        rightSlot={
          <a
            href={`${PROFILE.linkedinUrl}/details/recommendations/`}
            target="_blank"
            rel="noopener noreferrer"
            className="ui-interactive inline-flex items-center gap-1.5 rounded-[var(--radius-control)] border border-hairline bg-panel px-2.5 py-1 text-xs text-ink-secondary hover:border-hairline-strong hover:bg-panel-hover hover:text-ink"
          >
            <span>{lang === 'en' ? 'Verify on LinkedIn' : 'Ver no LinkedIn'}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-ink-dim" strokeWidth={1.65} aria-hidden="true" />
          </a>
        }
      />

      <div className="space-y-4">
        {RECOMMENDATIONS.map((rec) => (
          <RecommendationCard
            key={rec.id}
            recommendation={rec}
            lang={lang}
            expanded={expandedId === rec.id}
            onToggleExpand={() => setExpandedId(expandedId === rec.id ? null : rec.id)}
          />
        ))}
      </div>
    </div>
  );
}
