'use client';

import { useState } from 'react';
import { CommandPill } from '@/components/ui/CommandPill';
import { DownloadCounter } from '@/components/ui/DownloadCounter';
import { ExternalLinkButton } from '@/components/ui/ExternalLinkButton';
import { ViewHeader } from '@/components/ui/ViewHeader';
import type { BreuTokenId } from '@/data/workspace';
import { useWorkspaceCatalog } from '@/hooks/useWorkspaceCatalog';
import { FALLBACK_DOWNLOAD_STATS, formatCompactNumber } from '@/lib/downloads';
import { BreuSwatchGrid, BreuTargetPresets, BreuTokenInspector } from './components';
import type { BreuProjectViewProps } from './types';

export function BreuProjectView({ lang, project, breuMeta }: BreuProjectViewProps) {
  const { breuMeta: catalogBreuMeta } = useWorkspaceCatalog();
  const [hoveredToken, setHoveredToken] = useState<BreuTokenId | null>(null);
  const [lockedToken, setLockedToken] = useState<BreuTokenId | null>(null);
  const activeToken = hoveredToken ?? lockedToken;

  const meta = breuMeta ?? catalogBreuMeta;
  const downloads = project.live.downloads ?? FALLBACK_DOWNLOAD_STATS.breu;
  const stars = project.live.stars ?? 5;
  const release = project.live.latestRelease ?? (project.live.npmVersion ? `v${project.live.npmVersion}` : null);

  function handleSelectToken(token: BreuTokenId) {
    setLockedToken((curr) => (curr === token ? null : token));
  }

  return (
    <div className="mx-auto w-full max-w-[1060px] space-y-6 px-4 py-6 sm:px-7 sm:py-8">
      <ViewHeader
        path={project.fileId}
        pathColorClass="text-syn-purple"
        title={project.title}
        description={
          lang === 'en'
            ? `A pure #000000 dark theme built from a single YAML source of truth with ${meta.ruleCount} color rules targeting ${meta.toolCount} developer tools via one interactive NPX CLI.`
            : `Tema dark #000000 puro compilado a partir de uma única fonte YAML com ${meta.ruleCount} regras de cor para ${meta.toolCount} ferramentas dev via CLI interativa em NPX.`
        }
        rightSlot={
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <DownloadCounter stats={downloads} lang={lang} accent="purple" />
            <span className="tnum rounded border border-hairline bg-panel px-2.5 py-1 text-ink-muted">
              {lang === 'en'
                ? `${formatCompactNumber(stars)} GitHub stars`
                : `${formatCompactNumber(stars)} estrelas no GitHub`}
            </span>
            {release && (
              <span className="tnum rounded border border-hairline bg-panel px-2.5 py-1 font-mono text-ink-muted">
                {release}
              </span>
            )}
            <span className="tnum rounded border border-hairline bg-panel px-2.5 py-1 font-mono text-ink-dim">
              {lang === 'en' ? `${meta.ruleCount} rules` : `${meta.ruleCount} regras`}
            </span>
          </div>
        }
        bottomSlot={
          <>
            <CommandPill
              command={project.snippet || 'npx @pedroab0/breu'}
              lang={lang}
              iconColorClass="text-syn-green"
            />
            <ExternalLinkButton href={project.repoUrl} label="GitHub" />
            <ExternalLinkButton
              href="https://marketplace.visualstudio.com/items?itemName=pedroab0.breu"
              label="VS Code"
            />
            <ExternalLinkButton href="https://open-vsx.org/extension/pedroab0/breu" label="Open VSX" />
            <ExternalLinkButton href="https://www.npmjs.com/package/@pedroab0/breu" label="npm" />
          </>
        }
      />

      <BreuSwatchGrid
        lang={lang}
        activeToken={activeToken}
        lockedToken={lockedToken}
        onHoverToken={setHoveredToken}
        onSelectToken={handleSelectToken}
      />
      <BreuTokenInspector
        lang={lang}
        activeToken={activeToken}
        lockedToken={lockedToken}
        onClearLock={() => setLockedToken(null)}
      />
      <BreuTargetPresets lang={lang} />
    </div>
  );
}
