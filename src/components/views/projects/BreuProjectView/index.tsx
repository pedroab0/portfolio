'use client';

import { useState } from 'react';
import { CommandPill } from '@/components/ui/CommandPill';
import { DownloadCounter } from '@/components/ui/DownloadCounter';
import { ExternalLinkButton } from '@/components/ui/ExternalLinkButton';
import { ViewHeader } from '@/components/ui/ViewHeader';
import type { BreuTokenId } from '@/data/workspace';
import { useWorkspaceCatalog } from '@/hooks/useWorkspaceCatalog';
import { BREU_NPX_CMD } from '@/lib/breuCli';
import { FALLBACK_DOWNLOAD_STATS, formatCompactNumber } from '@/lib/downloads';
import { BreuCliBuilder, BreuSwatchGrid, BreuTargetPresets, BreuTokenInspector } from './components';
import type { BreuProjectViewProps } from './types';

export function BreuProjectView({ lang, project, breuMeta }: BreuProjectViewProps) {
  const { breuMeta: catalogBreuMeta } = useWorkspaceCatalog();
  const [hoveredToken, setHoveredToken] = useState<BreuTokenId | null>(null);
  const [lockedToken, setLockedToken] = useState<BreuTokenId | null>(null);
  const activeToken = hoveredToken ?? lockedToken;
  const meta = breuMeta ?? catalogBreuMeta;
  const downloads = project.live.downloads ?? FALLBACK_DOWNLOAD_STATS.breu;
  const stars = project.live.stars ?? 5;
  const release = project.live.npmVersion
    ? `v${project.live.npmVersion}`
    : project.live.latestRelease;
  const isEn = lang === 'en';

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
          isEn
            ? `Pure #000000 OLED dark theme compiled from one YAML source of truth (${meta.ruleCount} rules) for ${meta.toolCount} developer tools including T3 Code and Claude Code, shipped with a revamped zero-dependency interactive CLI.`
            : `Tema dark OLED #000000 puro compilado de uma única fonte YAML (${meta.ruleCount} regras) para ${meta.toolCount} ferramentas dev incluindo T3 Code e Claude Code, com nova CLI interativa sem dependências.`
        }
        rightSlot={
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <DownloadCounter stats={downloads} lang={lang} accent="purple" />
            <span className="tnum rounded border border-hairline bg-panel px-2.5 py-1 text-ink-muted">
              {isEn
                ? `${formatCompactNumber(stars)} GitHub stars`
                : `${formatCompactNumber(stars)} estrelas no GitHub`}
            </span>
            {release && (
              <span className="tnum rounded border border-hairline bg-panel px-2.5 py-1 font-mono text-ink-muted">
                {release}
              </span>
            )}
            <span className="tnum rounded border border-hairline bg-panel px-2.5 py-1 text-ink-dim">
              {isEn ? `${meta.toolCount} tools` : `${meta.toolCount} alvos`}
            </span>
            <span className="tnum rounded border border-hairline bg-panel px-2.5 py-1 text-ink-dim">
              {isEn ? `${meta.ruleCount} rules` : `${meta.ruleCount} regras`}
            </span>
          </div>
        }
        bottomSlot={
          <>
            <CommandPill
              command={project.snippet || BREU_NPX_CMD}
              lang={lang}
              iconColorClass="text-syn-green"
            />
            <ExternalLinkButton href={project.repoUrl} label="GitHub" />
            <ExternalLinkButton href="https://marketplace.visualstudio.com/items?itemName=pedroab0.breu" label="VS Code" />
            <ExternalLinkButton href="https://open-vsx.org/extension/pedroab0/breu" label="Open VSX" />
            <ExternalLinkButton href="https://www.npmjs.com/package/@pedroab0/breu" label="npm" />
          </>
        }
      />

      <BreuSwatchGrid
        lang={lang}
        ruleCount={meta.ruleCount}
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
      <BreuCliBuilder lang={lang} version={release} />
      <BreuTargetPresets lang={lang} />
    </div>
  );
}
