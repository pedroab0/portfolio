'use client';

import { CommandPill } from '@/components/ui/CommandPill';
import { ExternalLinkButton } from '@/components/ui/ExternalLinkButton';
import { ViewHeader } from '@/components/ui/ViewHeader';
import { PROJECT_ACCENT_STYLES } from '@/data/accents';
import { ProjectHighlightsPanel, ProjectStackBar, ProjectTelemetryStrip } from './components';
import type { GenericProjectViewProps } from './types';

export function GenericProjectView({ lang, project, onSelectSkill }: GenericProjectViewProps) {
  const accentStyle = PROJECT_ACCENT_STYLES[project.accent] ?? PROJECT_ACCENT_STYLES.cyan;
  const languageLabel = project.live.primaryLanguage ?? project.language;

  return (
    <div
      data-project-view="generic"
      className="mx-auto w-full max-w-[1060px] space-y-6 px-4 py-6 sm:px-7 sm:py-8"
    >
      <ViewHeader
        path={project.fileId}
        pathColorClass={accentStyle.text}
        title={project.title}
        description={project.summary[lang]}
        rightSlot={
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className={`rounded border border-hairline px-2.5 py-1 font-medium ${accentStyle.badge}`}>
              {project.interactiveBadge[lang]}
            </span>
            {languageLabel && (
              <span className="rounded border border-hairline bg-panel px-2.5 py-1 text-ink-muted">
                {languageLabel}
              </span>
            )}
          </div>
        }
        bottomSlot={
          <>
            {project.snippet && (
              <CommandPill command={project.snippet} lang={lang} iconColorClass={accentStyle.text} />
            )}
            <ExternalLinkButton href={project.repoUrl} label="GitHub" />
            {project.npmPackage && (
              <ExternalLinkButton
                href={`https://www.npmjs.com/package/${project.npmPackage}`}
                label="npm"
              />
            )}
            {project.homepageUrl && (
              <ExternalLinkButton
                href={project.homepageUrl}
                label={lang === 'en' ? 'Homepage' : 'Site'}
              />
            )}
          </>
        }
      />

      <ProjectTelemetryStrip lang={lang} project={project} />
      <ProjectHighlightsPanel lang={lang} project={project} />
      <ProjectStackBar lang={lang} project={project} onSelectSkill={onSelectSkill} />
    </div>
  );
}
