'use client';

import { AGENT_SKILLS_CATALOG } from '@/data/workspace';
import { SkillDetailPanel, SkillSelectorList } from './components';
import type { SkillCatalogExplorerProps } from './types';

export function SkillCatalogExplorer({
  lang,
  skills,
  activeSkillId,
  onSelectSkill,
}: SkillCatalogExplorerProps) {
  const catalog = skills && skills.length > 0 ? skills : AGENT_SKILLS_CATALOG;
  const active = catalog.find((item) => item.id === activeSkillId) ?? catalog[0];
  if (!active) return null;

  return (
    <section className="glass-panel overflow-hidden rounded-[var(--radius-panel)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-4 py-2.5">
        <h2 className="font-mono text-xs font-medium text-ink-secondary">
          {lang === 'en'
            ? `Inspect the ${catalog.length} included skills (click to preview workflow)`
            : `Explore as ${catalog.length} skills incluídas (clique para inspecionar o fluxo)`}
        </h2>
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-ink-muted">
          <span className="rounded border border-hairline bg-canvas px-1.5 py-0.5">Design SDD</span>
          <span className="rounded border border-hairline bg-canvas px-1.5 py-0.5">One-Shot</span>
          <span className="rounded border border-hairline bg-canvas px-1.5 py-0.5">
            {lang === 'en' ? 'Architecture' : 'Arquitetura'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 divide-y divide-hairline lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        <SkillSelectorList
          lang={lang}
          skills={catalog}
          activeSkillId={active.id}
          onSelectSkill={onSelectSkill}
        />
        <SkillDetailPanel lang={lang} skill={active} />
      </div>
    </section>
  );
}
