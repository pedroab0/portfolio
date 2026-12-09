import { CNPJ_DESIGN_PILLARS } from '@/data/workspace';
import type { CnpjArchitectureGridProps } from './types';

export function CnpjArchitectureGrid({ lang }: CnpjArchitectureGridProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {CNPJ_DESIGN_PILLARS.map((pillar) => (
        <article
          key={pillar.tag}
          className="glass-panel space-y-1.5 rounded-[var(--radius-panel)] p-4"
        >
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-sm font-semibold text-ink">{pillar.title[lang]}</h2>
            <span className="rounded bg-tint-orange px-1.5 py-0.5 font-mono text-[10px] text-syn-orange">
              {pillar.tag}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-ink-muted">{pillar.body[lang]}</p>
        </article>
      ))}
    </div>
  );
}
