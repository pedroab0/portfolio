'use client';

import { useState } from 'react';
import { CommandPill } from '@/components/ui/CommandPill';
import {
  AGENT_SKILLS_CATALOG,
  SUPPORTED_AGENT_CONFIGS,
  type AgentRuntimeConfig,
} from '@/data/workspace';
import { OptionPillGroup } from './components';
import type { AgentCliBuilderProps, CliPresetOption } from './types';

export function AgentCliBuilder({
  lang,
  skills,
  selectedPreset,
  onSelectPreset,
}: AgentCliBuilderProps) {
  const [agentId, setAgentId] = useState<AgentRuntimeConfig['id']>('claude');
  const catalog = skills && skills.length > 0 ? skills : AGENT_SKILLS_CATALOG;
  const activeAgent =
    SUPPORTED_AGENT_CONFIGS.find((a) => a.id === agentId) ?? SUPPORTED_AGENT_CONFIGS[0];
  const command = `npx @pedroab0/skills@latest --agent ${activeAgent.id} --skill ${selectedPreset}`;
  const pathSkillToken = selectedPreset === 'all' || selectedPreset === 'sdd' ? '<skill>' : selectedPreset;
  const globalPath = activeAgent.globalPath.replace('<skill>', pathSkillToken);
  const localPath = activeAgent.localPath.replace('<skill>', pathSkillToken);
  const presetOptions: Array<{ id: CliPresetOption; label: string }> = [
    { id: 'all', label: `all (${catalog.length} skills)` },
    { id: 'sdd', label: lang === 'en' ? 'sdd (Figma pipeline)' : 'sdd (pipeline Figma)' },
    ...catalog.map((skill) => ({ id: skill.id, label: skill.id })),
  ];

  return (
    <section className="glass-panel overflow-hidden rounded-[var(--radius-panel)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-4 py-2.5">
        <h2 className="font-mono text-xs font-medium text-ink-secondary">
          {lang === 'en'
            ? 'Install command generator (6 AI coding agents)'
            : 'Gerador de comando CLI (6 agentes de IA)'}
        </h2>
        <span className="font-mono text-[11px] text-ink-muted">
          {lang === 'en' ? 'Interactive or flag-driven' : 'Interativo ou via flags'}
        </span>
      </div>

      <div className="space-y-4 bg-canvas p-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <OptionPillGroup
            label={lang === 'en' ? '1. Pick your agent runtime' : '1. Escolha seu agente'}
            options={SUPPORTED_AGENT_CONFIGS}
            selectedId={activeAgent.id}
            accent="pink"
            onSelect={setAgentId}
          />
          <OptionPillGroup
            label={lang === 'en' ? '2. Pick skill or suite preset' : '2. Escolha a skill ou suíte'}
            options={presetOptions}
            selectedId={selectedPreset}
            accent="cyan"
            compact
            onSelect={onSelectPreset}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-control)] border border-hairline bg-panel px-3.5 py-3">
          <CommandPill command={command} lang={lang} iconColorClass="text-syn-pink" />
          <div className="flex flex-wrap gap-3 font-mono text-[11px] text-ink-muted">
            <span>
              global: <code className="text-ink-secondary">{globalPath}</code>
            </span>
            <span>
              local: <code className="text-ink-secondary">{localPath}</code>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
