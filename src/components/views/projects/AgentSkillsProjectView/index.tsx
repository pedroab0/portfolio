'use client';

import { useState } from 'react';
import { CommandPill } from '@/components/ui/CommandPill';
import { DownloadCounter } from '@/components/ui/DownloadCounter';
import { ExternalLinkButton } from '@/components/ui/ExternalLinkButton';
import { ViewHeader } from '@/components/ui/ViewHeader';
import { AGENT_SKILLS_CATALOG, FIGMA_PLUGIN_URL } from '@/data/workspace';
import { useWorkspaceCatalog } from '@/hooks/useWorkspaceCatalog';
import { FALLBACK_DOWNLOAD_STATS, formatCompactNumber } from '@/lib/downloads';
import {
  AgentCliBuilder,
  SkillCatalogExplorer,
  SkillsHighlightsStrip,
  type CliPresetOption,
} from './components';
import type { AgentSkillsProjectViewProps } from './types';

export function AgentSkillsProjectView({ lang, project, skillsCatalog }: AgentSkillsProjectViewProps) {
  const { skillsCatalog: catalogSkills } = useWorkspaceCatalog();
  const skills = skillsCatalog?.length
    ? skillsCatalog
    : catalogSkills.length
      ? catalogSkills
      : AGENT_SKILLS_CATALOG;
  const [activeSkillId, setActiveSkillId] = useState<string>(skills[0]?.id ?? 'figma-extractor');
  const [cliPreset, setCliPreset] = useState<CliPresetOption>('sdd');

  const downloads = project.live.downloads ?? FALLBACK_DOWNLOAD_STATS.skills;
  const version = project.live.npmVersion
    ? `v${project.live.npmVersion}`
    : project.live.latestRelease ?? 'v1.6.1';
  const stars = project.live.stars;

  function handleSelectSkill(id: string) {
    setActiveSkillId(id);
    setCliPreset(id);
  }

  return (
    <div className="mx-auto w-full max-w-[1060px] space-y-6 px-4 py-6 sm:px-7 sm:py-8">
      <ViewHeader
        path={project.fileId}
        pathColorClass="text-syn-pink"
        title={project.title}
        description={
          lang === 'en'
            ? `Curated suite of ${skills.length} modular, zero-dependency Agent Skills that give AI coding assistants deterministic engineering workflows: a full Spec-Driven Figma-to-UI pipeline (plus a published Figma Community plugin) and multi-repo architecture scaffolding.`
            : `Coleção curada de ${skills.length} Agent Skills modulares e sem dependências que dão a assistentes de IA fluxos determinísticos de engenharia: um pipeline Spec-Driven completo de Figma para UI (com plugin publicado na Figma Community) e scaffolding de meta-repositórios.`
        }
        rightSlot={
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <DownloadCounter stats={downloads} lang={lang} accent="pink" registryLabel="npm" />
            <span className="tnum rounded border border-hairline bg-panel px-2.5 py-1 font-mono text-ink-muted">
              {version}
            </span>
            {stars !== null && (
              <span className="tnum rounded border border-hairline bg-panel px-2.5 py-1 text-ink-muted">
                {lang === 'en' ? `${formatCompactNumber(stars)} stars` : `${formatCompactNumber(stars)} estrelas`}
              </span>
            )}
            <span className="rounded border border-hairline bg-panel px-2.5 py-1 font-mono text-ink-dim">
              SKILL.md
            </span>
          </div>
        }
        bottomSlot={
          <>
            <CommandPill
              command={project.snippet || 'npx @pedroab0/skills@latest'}
              lang={lang}
              iconColorClass="text-syn-pink"
            />
            <ExternalLinkButton href={project.repoUrl} label="GitHub" />
            <ExternalLinkButton href="https://www.npmjs.com/package/@pedroab0/skills" label="npm" />
            <ExternalLinkButton
              href={FIGMA_PLUGIN_URL}
              label={lang === 'en' ? 'Figma Plugin' : 'Plugin Figma'}
            />
          </>
        }
      />

      <SkillCatalogExplorer
        lang={lang}
        skills={skills}
        activeSkillId={activeSkillId}
        onSelectSkill={handleSelectSkill}
      />
      <AgentCliBuilder lang={lang} skills={skills} selectedPreset={cliPreset} onSelectPreset={setCliPreset} />
      <SkillsHighlightsStrip lang={lang} />
    </div>
  );
}
