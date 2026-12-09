'use client';

import { CommandPill } from '@/components/ui/CommandPill';
import { DownloadCounter } from '@/components/ui/DownloadCounter';
import { ExternalLinkButton } from '@/components/ui/ExternalLinkButton';
import { ViewHeader } from '@/components/ui/ViewHeader';
import { FALLBACK_DOWNLOAD_STATS, formatCompactNumber } from '@/lib/downloads';
import { SwrApiShowcase, SwrMutationSimulator } from './components';
import type { SwrCatalystProjectViewProps } from './types';

export function SwrCatalystProjectView({ lang, project }: SwrCatalystProjectViewProps) {
  const downloads = project.live.downloads ?? FALLBACK_DOWNLOAD_STATS.swrCatalyst;
  const version = project.live.npmVersion
    ? `v${project.live.npmVersion}`
    : project.live.latestRelease;
  const stars = project.live.stars;
  const license = project.live.license ?? 'MIT';
  const demoUrl = project.homepageUrl ?? 'https://swr-catalyst-demo.vercel.app';

  return (
    <div className="mx-auto w-full max-w-[1060px] space-y-6 px-4 py-6 sm:px-7 sm:py-8">
      <ViewHeader
        path={project.fileId}
        pathColorClass="text-syn-green"
        title={project.title}
        description={
          lang === 'en'
            ? 'Vercel SWR excels at fetching, but mutations require heavy cache and rollback boilerplate. swr-catalyst adds declarative CRUD hooks, optimistic UI with automatic rollback, structured SWRKeys, and rich MutationError diagnostics in ~3.2KB.'
            : 'O SWR da Vercel brilha em fetching, mas mutações exigem muito boilerplate de cache e rollback. swr-catalyst adiciona hooks CRUD declarativos, optimistic UI com rollback automático, SWRKeys estruturadas e diagnósticos ricos com MutationError em ~3.2KB.'
        }
        rightSlot={
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <DownloadCounter stats={downloads} lang={lang} accent="green" registryLabel="npm" />
            {version && (
              <span className="tnum rounded border border-hairline bg-panel px-2.5 py-1 font-mono text-ink-muted">
                {version}
              </span>
            )}
            {stars !== null && (
              <span className="tnum rounded border border-hairline bg-panel px-2.5 py-1 text-ink-muted">
                {lang === 'en'
                  ? `${formatCompactNumber(stars)} stars`
                  : `${formatCompactNumber(stars)} estrelas`}
              </span>
            )}
            <span className="tnum rounded border border-hairline bg-panel px-2.5 py-1 text-ink-muted">
              ~3.2KB min+gzip
            </span>
            <span className="rounded border border-hairline bg-panel px-2.5 py-1 text-ink-muted">
              {license}
            </span>
          </div>
        }
        bottomSlot={
          <>
            <CommandPill command="pnpm add swr-catalyst" lang={lang} iconColorClass="text-syn-green" />
            <ExternalLinkButton href={project.repoUrl} label="GitHub" />
            <ExternalLinkButton href="https://www.npmjs.com/package/swr-catalyst" label="npm" />
            <ExternalLinkButton
              href={demoUrl}
              label={lang === 'en' ? 'Live Demo' : 'Demo ao vivo'}
            />
          </>
        }
      />

      <SwrMutationSimulator lang={lang} />
      <SwrApiShowcase lang={lang} />
    </div>
  );
}
