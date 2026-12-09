import { FIGMA_PLUGIN_URL, SKILLS_PILLARS } from '@/data/workspace';
import { ExternalLinkButton } from '@/components/ui/ExternalLinkButton';
import type { SkillsHighlightsStripProps } from './types';

export function SkillsHighlightsStrip({ lang }: SkillsHighlightsStripProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {SKILLS_PILLARS.map((pillar) => (
          <article
            key={pillar.metric.en}
            className="glass-panel space-y-1.5 rounded-[var(--radius-panel)] p-4"
          >
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-sm font-semibold text-ink">{pillar.title[lang]}</h2>
              <span className="tnum font-mono text-xs text-syn-pink">{pillar.metric[lang]}</span>
            </div>
            <p className="text-xs leading-relaxed text-ink-muted">{pillar.body[lang]}</p>
          </article>
        ))}
      </div>

      <section className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-panel)] px-4 py-3.5">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xs font-semibold text-ink">Node JSON Extractor</h2>
            <span className="rounded border border-hairline bg-panel px-1.5 py-0.5 text-[11px] text-ink-muted">
              {lang === 'en' ? 'Figma Community Plugin' : 'Plugin Figma Community'}
            </span>
            <span className="rounded bg-tint-cyan px-1.5 py-0.5 text-[11px] font-medium text-syn-cyan">
              {lang === 'en' ? 'Zero-API companion' : 'Companheiro sem API'}
            </span>
          </div>
          <p className="max-w-2xl text-xs leading-relaxed text-ink-muted">
            {lang === 'en'
              ? 'Extract compact node JSON specs directly inside Figma Desktop with no REST API tokens or rate limits, feeding straight into figma-to-spec and figma-node-builder.'
              : 'Extraia specs JSON compactas direto no Figma Desktop sem tokens REST nem rate limits, alimentando diretamente o figma-to-spec e o figma-node-builder.'}
          </p>
        </div>

        <ExternalLinkButton
          href={FIGMA_PLUGIN_URL}
          label={lang === 'en' ? 'Open Figma Plugin' : 'Abrir Plugin Figma'}
        />
      </section>
    </div>
  );
}
