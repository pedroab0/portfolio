import type { CareerDeliverablesListProps } from './types';

export function CareerDeliverablesList({ deliverables, lang }: CareerDeliverablesListProps) {
  return (
    <section className="space-y-3">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-xs font-medium text-ink-muted">
          {lang === 'en'
            ? 'Architecture & engineering deliverables'
            : 'Arquitetura e entregas técnicas'}
        </h2>
        <span className="tnum font-mono text-xs text-ink-dim">
          {deliverables.length} {lang === 'en' ? 'streams' : 'frentes'}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {deliverables.map((item, idx) => (
          <article
            key={item.title.en}
            className="glass-panel flex flex-col gap-2 rounded-[var(--radius-panel)] p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded border border-hairline bg-canvas px-2 py-0.5 text-[11px] font-medium text-syn-cyan">
                {item.area[lang]}
              </span>
              <span className="tnum font-mono text-xs text-line-number">
                {String(idx + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="text-sm font-semibold text-ink">{item.title[lang]}</h3>
            <p className="text-xs leading-relaxed text-ink-muted">{item.detail[lang]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
