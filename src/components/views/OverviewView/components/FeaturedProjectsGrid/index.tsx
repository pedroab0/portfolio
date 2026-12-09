'use client';

import { ArrowUpRight } from 'lucide-react';
import { FileIcon } from '@/components/ui/FileIcon';
import { PROJECT_ACCENT_STYLES } from '@/data/accents';
import { UI_COPY } from '@/data/workspace';
import { formatCompactDownloads, formatCompactNumber } from '@/lib/downloads';
import type { DynamicProject } from '@/types/projects';
import type { Lang } from '@/types/workspace';
import type { FeaturedProjectsGridProps } from './types';

function resolveProjectMetric(project: DynamicProject, lang: Lang): string {
  if (project.live.downloads && project.live.downloads.total > 0) {
    return formatCompactDownloads(project.live.downloads.total);
  }
  if (project.live.stars !== null && project.live.stars > 0) {
    return `★ ${formatCompactNumber(project.live.stars)}`;
  }
  if (project.live.dependencyCount === 0) {
    return '0 deps';
  }
  return project.tag[lang];
}

export function FeaturedProjectsGrid({
  lang,
  projects,
  onOpenFile,
}: FeaturedProjectsGridProps) {
  const t = UI_COPY[lang];

  return (
    <section className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xs font-medium text-ink-secondary">{t.quickLaunch}</h2>
        <span className="font-mono text-xs text-ink-dim">projects/ ({projects.length})</span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {projects.map((project) => {
          const style = PROJECT_ACCENT_STYLES[project.accent] ?? PROJECT_ACCENT_STYLES.cyan;
          return (
            <button
              key={project.fileId}
              type="button"
              onClick={() => onOpenFile(project.fileId)}
              className={`glass-panel ui-interactive group flex flex-col justify-between gap-3 rounded-[var(--radius-panel)] p-4 text-left hover:bg-panel-hover active:translate-y-px ${style.borderHover}`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex min-w-0 items-center gap-2">
                    <FileIcon fileId={project.fileId} className="h-4 w-4 shrink-0" />
                    <span className={`truncate font-mono text-sm font-semibold text-ink ${style.titleHover}`}>
                      {project.title}
                    </span>
                  </span>
                  <span className={`shrink-0 rounded px-2 py-0.5 text-[11px] font-medium ${style.badge}`}>
                    {project.interactiveBadge[lang]}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-ink-muted">{project.summary[lang]}</p>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-hairline-subtle pt-2.5">
                <code className="truncate font-mono text-[11px] text-ink-secondary">{project.snippet}</code>
                <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-ink-dim">
                  <span className="tnum">{resolveProjectMetric(project, lang)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
