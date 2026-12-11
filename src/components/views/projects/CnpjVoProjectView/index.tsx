'use client';

import { DownloadCounter } from '@/components/ui/DownloadCounter';
import { ExternalLinkButton } from '@/components/ui/ExternalLinkButton';
import { ViewHeader } from '@/components/ui/ViewHeader';
import { FALLBACK_DOWNLOAD_STATS, formatCompactNumber } from '@/lib/downloads';
import {
  CnpjArchitectureGrid,
  CnpjBenchmarksAndCode,
  CnpjInstallPanel,
  CnpjPlayground,
} from './components';
import type { CnpjVoProjectViewProps } from './types';

export function CnpjVoProjectView({ lang, project }: CnpjVoProjectViewProps) {
  const { stars, latestRelease, npmVersion, dependencyCount } = project.live;
  const downloads = project.live.downloads ?? FALLBACK_DOWNLOAD_STATS.cnpjVo;
  const release = latestRelease ?? (npmVersion ? `v${npmVersion}` : null);
  const depsLabel =
    dependencyCount === null || dependencyCount === 0 ? '0 deps' : `${dependencyCount} deps`;

  return (
    <div className="mx-auto w-full max-w-[1060px] space-y-6 px-4 py-6 sm:px-7 sm:py-8">
      <ViewHeader
        path={project.fileId}
        pathColorClass="text-syn-orange"
        title={project.title}
        description={
          lang === 'en'
            ? 'Stop passing company tax IDs around as fragile raw strings. cnpj-vo models Brazilian CNPJs as immutable DDD Value Objects, supporting classic numeric (mod-11) and the new 2026 alphanumeric format. Install it from npm, or copy only the modules you need into your own domain layer with npx.'
            : 'Pare de trafegar CNPJs como strings cruas e frágeis. cnpj-vo modela o CNPJ brasileiro como Value Object DDD imutável, suportando o formato numérico clássico (módulo 11) e o novo alfanumérico 2026. Instale pelo npm ou copie só os módulos que precisar para a sua camada de domínio com npx.'
        }
        rightSlot={
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <DownloadCounter stats={downloads} lang={lang} accent="orange" registryLabel="npm" />
            <span className="rounded border border-hairline bg-tint-orange px-2.5 py-1 font-medium text-syn-orange">
              DDD Value Object
            </span>
            {release && (
              <span className="tnum rounded border border-hairline bg-panel px-2.5 py-1 font-mono text-ink-muted">
                {release}
              </span>
            )}
            {stars !== null && (
              <span className="tnum rounded border border-hairline bg-panel px-2.5 py-1 text-ink-muted">
                {lang === 'en'
                  ? `${formatCompactNumber(stars)} stars`
                  : `${formatCompactNumber(stars)} estrelas`}
              </span>
            )}
            <span className="tnum rounded border border-hairline bg-panel px-2.5 py-1 font-mono text-ink-muted">
              {depsLabel}
            </span>
            <span className="rounded border border-hairline bg-panel px-2.5 py-1 text-ink-muted">
              {lang === 'en' ? 'zod optional' : 'zod opcional'}
            </span>
          </div>
        }
        bottomSlot={
          <>
            <ExternalLinkButton href={project.repoUrl} label="GitHub" />
            {project.npmPackage && (
              <ExternalLinkButton
                href={`https://www.npmjs.com/package/${project.npmPackage}`}
                label="npm"
              />
            )}
          </>
        }
      />

      <CnpjInstallPanel lang={lang} />
      <CnpjPlayground lang={lang} />
      <CnpjArchitectureGrid lang={lang} />
      <CnpjBenchmarksAndCode lang={lang} />
    </div>
  );
}
