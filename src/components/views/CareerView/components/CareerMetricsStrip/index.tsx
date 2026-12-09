import type { CareerMetricsStripProps } from './types';

const TONE_VALUE_CLASS = {
  cyan: 'text-syn-cyan',
  green: 'text-syn-green',
  purple: 'text-syn-purple',
  orange: 'text-syn-orange',
} as const;

export function CareerMetricsStrip({ metrics, lang }: CareerMetricsStripProps) {
  return (
    <section
      aria-label={lang === 'en' ? 'Role scope and highlights' : 'Escopo e destaques do cargo'}
      className="grid grid-cols-2 gap-3 lg:grid-cols-4"
    >
      {metrics.map((metric) => (
        <div
          key={metric.value.en}
          className="glass-panel space-y-1 rounded-[var(--radius-panel)] px-4 py-3.5"
        >
          <p className={`tnum font-mono text-sm font-semibold ${TONE_VALUE_CLASS[metric.tone]}`}>
            {metric.value[lang]}
          </p>
          <p className="text-xs leading-snug text-ink-muted">{metric.label[lang]}</p>
        </div>
      ))}
    </section>
  );
}
