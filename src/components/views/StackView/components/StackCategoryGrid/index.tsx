'use client';

import type { StackCategoryGridProps } from './types';

export function StackCategoryGrid({
  categories,
  lang,
  stackIndex,
  selectedSkill,
  onToggleSkill,
}: StackCategoryGridProps) {
  if (categories.length === 0) {
    return (
      <p className="glass-panel rounded-[var(--radius-panel)] px-5 py-8 text-center text-sm text-ink-muted">
        {lang === 'en' ? 'No matching technologies.' : 'Nenhuma tecnologia encontrada.'}
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {categories.map((category) => (
        <section key={category.key} className="glass-panel space-y-3 rounded-[var(--radius-panel)] p-5">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-mono text-xs font-medium text-syn-cyan">{category.label[lang]}</h2>
            <span className="tnum font-mono text-xs text-ink-dim">{category.items.length}</span>
          </div>
          <ul className="flex flex-wrap gap-2">
            {category.items.map((item) => {
              const refCount = stackIndex.getReferences(item).length;
              const active = selectedSkill === item;
              return (
                <li key={item}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => onToggleSkill(item)}
                    className={`ui-interactive inline-flex items-center gap-1.5 rounded-[var(--radius-control)] border px-3 py-1.5 font-mono text-xs ${
                      active
                        ? 'border-syn-cyan bg-tint-cyan text-ink'
                        : 'border-hairline bg-canvas text-ink-secondary hover:border-hairline-strong hover:text-ink'
                    }`}
                  >
                    <span>{item}</span>
                    {refCount > 0 && (
                      <span className="tnum text-[10px] text-syn-cyan">{refCount}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
