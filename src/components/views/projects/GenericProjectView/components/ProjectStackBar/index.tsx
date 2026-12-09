'use client';

import { PROJECT_ACCENT_STYLES } from '@/data/accents';
import type { ProjectStackBarProps } from './types';

function collectStackChips(stack: string[], topics: string[]): string[] {
  const seen = new Set<string>();
  const chips: string[] = [];

  for (const raw of [...stack, ...topics]) {
    const trimmed = raw.trim();
    const key = trimmed.toLowerCase();
    if (!trimmed || key === 'portfolio' || seen.has(key)) continue;
    seen.add(key);
    chips.push(trimmed);
  }
  return chips;
}

export function ProjectStackBar({ lang, project, onSelectSkill }: ProjectStackBarProps) {
  const chips = collectStackChips(project.stack, project.live.topics);
  if (chips.length === 0) return null;

  const accentStyle = PROJECT_ACCENT_STYLES[project.accent] ?? PROJECT_ACCENT_STYLES.cyan;

  return (
    <section
      aria-label={lang === 'en' ? 'Stack and topics' : 'Stack e tópicos'}
      className="glass-panel space-y-3 rounded-[var(--radius-panel)] p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xs font-medium text-ink-secondary">
          {lang === 'en' ? 'Stack & topics' : 'Stack e tópicos'}
        </h2>
        {onSelectSkill && (
          <span className="text-[11px] text-ink-dim">
            {lang === 'en'
              ? 'Select a chip to inspect in stack.json'
              : 'Selecione um item para abrir em stack.json'}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {chips.map((chip) =>
          onSelectSkill ? (
            <button
              key={chip}
              type="button"
              onClick={() => onSelectSkill(chip)}
              aria-label={
                lang === 'en' ? `Inspect ${chip} in stack graph` : `Inspecionar ${chip} no grafo de stack`
              }
              className={`ui-interactive rounded-[var(--radius-control)] border border-hairline bg-canvas px-2.5 py-1.5 font-mono text-xs text-ink-secondary hover:bg-panel-hover active:translate-y-px ${accentStyle.chipHover}`}
            >
              {chip}
            </button>
          ) : (
            <span
              key={chip}
              className="rounded-[var(--radius-control)] border border-hairline bg-canvas px-2.5 py-1.5 font-mono text-xs text-ink-secondary"
            >
              {chip}
            </span>
          )
        )}
      </div>
    </section>
  );
}
