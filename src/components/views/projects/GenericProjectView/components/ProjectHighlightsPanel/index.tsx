import { ChevronRight } from 'lucide-react';
import { PROJECT_ACCENT_STYLES } from '@/data/accents';
import type { ProjectHighlightsPanelProps } from './types';

export function ProjectHighlightsPanel({ lang, project }: ProjectHighlightsPanelProps) {
  const accentStyle = PROJECT_ACCENT_STYLES[project.accent] ?? PROJECT_ACCENT_STYLES.cyan;
  const highlights = project.live.highlights?.[lang] ?? [];
  const excerpt = project.live.readmeExcerpt?.[lang]?.trim() || null;
  const showIntroExcerpt = Boolean(excerpt && excerpt !== project.summary[lang]);

  return (
    <section
      aria-label={lang === 'en' ? 'Project highlights' : 'Destaques do projeto'}
      className="glass-panel space-y-4 rounded-[var(--radius-panel)] p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline-subtle pb-3">
        <h2 className="text-xs font-medium text-ink-secondary">
          {highlights.length > 0
            ? lang === 'en'
              ? 'Key highlights'
              : 'Principais destaques'
            : lang === 'en'
              ? 'Repository overview'
              : 'Visão geral do repositório'}
        </h2>
        <span className="font-mono text-[11px] text-ink-dim">{project.slug}</span>
      </div>

      {highlights.length > 0 ? (
        <div className="space-y-4">
          {showIntroExcerpt && (
            <p className="max-w-[72ch] text-sm leading-relaxed text-ink-secondary">{excerpt}</p>
          )}
          <ul className="space-y-2.5">
            {highlights.map((entry, index) => (
              <li
                key={`${index}-${entry}`}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted"
              >
                <ChevronRight
                  className={`mt-1 h-3.5 w-3.5 shrink-0 ${accentStyle.text}`}
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{entry}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : excerpt ? (
        <p className="max-w-[72ch] text-sm leading-relaxed text-ink-secondary">{excerpt}</p>
      ) : (
        <p className="max-w-[72ch] text-sm leading-relaxed text-ink-muted">
          {lang === 'en'
            ? 'Full architecture notes, usage documentation, and release history are maintained directly in the GitHub repository.'
            : 'Notas de arquitetura, documentação de uso e histórico de releases são mantidos diretamente no repositório GitHub.'}
        </p>
      )}
    </section>
  );
}
