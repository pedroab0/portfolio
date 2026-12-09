import type { CareerImpactAndStackProps } from './types';

export function CareerImpactAndStack({ impact, stack, lang }: CareerImpactAndStackProps) {
  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div className="glass-panel space-y-2 rounded-[var(--radius-panel)] p-4 lg:col-span-6">
        <h2 className="text-xs font-medium text-syn-green">
          {lang === 'en' ? 'Business & team impact' : 'Impacto no produto e no time'}
        </h2>
        <p className="text-sm leading-relaxed text-ink-secondary">{impact[lang]}</p>
      </div>

      <div className="glass-panel space-y-2.5 rounded-[var(--radius-panel)] p-4 lg:col-span-6">
        <h2 className="text-xs font-medium text-ink-muted">
          {lang === 'en' ? 'Core stack & patterns' : 'Stack e práticas principais'}
        </h2>
        <ul className="flex flex-wrap gap-1.5">
          {stack.map((tech) => (
            <li
              key={tech}
              className="rounded border border-hairline bg-canvas px-2.5 py-1 font-mono text-xs text-ink-secondary"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
