'use client';

import { useMemo, useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { CAREER_ENTRIES, STACK_CATEGORIES, TOTAL_STACK_TOOLS } from '@/data/workspace';
import { useWorkspaceCatalog } from '@/hooks/useWorkspaceCatalog';
import { buildStackIndex } from '@/lib/stackGraph';
import { StackCategoryGrid, StackCrossRefPanel, StackFilterBar, StackRawJson } from './components';
import type { StackDisplayMode, StackViewProps } from './types';

export function StackView({ lang, focusedSkill, onSelectSkill, onOpenFile }: StackViewProps) {
  const { projects } = useWorkspaceCatalog();
  const [mode, setMode] = useState<StackDisplayMode>('structured');
  const [query, setQuery] = useState('');
  const [localSkill, setLocalSkill] = useState<string | null>(null);
  const selectedSkill = focusedSkill !== undefined ? focusedSkill : localSkill;
  const stackIndex = useMemo(() => buildStackIndex(projects, CAREER_ENTRIES), [projects]);

  const setSkill = (skill: string | null) => {
    setLocalSkill(skill);
    onSelectSkill?.(skill);
  };

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STACK_CATEGORIES.map((c) => ({
      ...c,
      items: c.items.filter((item) => !q || item.toLowerCase().includes(q)),
    })).filter((c) => c.items.length > 0);
  }, [query]);

  const matchCount = useMemo(
    () => filteredCategories.reduce((sum, c) => sum + c.items.length, 0),
    [filteredCategories]
  );

  const rawJson = useMemo(
    () => JSON.stringify(Object.fromEntries(filteredCategories.map((c) => [c.key, c.items])), null, 2),
    [filteredCategories]
  );

  return (
    <div className="mx-auto w-full max-w-[1060px] space-y-5 px-4 py-6 sm:px-7 sm:py-8">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-5">
        <div className="space-y-1.5">
          <p className="font-mono text-xs text-syn-yellow">stack.json</p>
          <h1 className="text-3xl font-semibold tracking-tight text-ink">
            {lang === 'en' ? 'Technical Stack' : 'Stack Técnica'}
          </h1>
          <p className="text-sm text-ink-muted">
            {lang === 'en'
              ? 'Click any technology to trace where it appears across projects and career history.'
              : 'Clique em qualquer tecnologia para ver em quais projetos e experiências ela aparece.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={lang === 'en' ? 'Display mode' : 'Modo de exibição'}
            className="inline-flex rounded-[var(--radius-control)] border border-hairline bg-panel p-0.5 text-xs"
          >
            <button
              type="button" aria-pressed={mode === 'structured'} onClick={() => setMode('structured')}
              className={`ui-interactive rounded px-2.5 py-1 ${mode === 'structured' ? 'bg-panel-active text-ink' : 'text-ink-muted hover:text-ink'}`}
            >
              {lang === 'en' ? 'Structured' : 'Estruturado'}
            </button>
            <button
              type="button" aria-pressed={mode === 'json'} onClick={() => setMode('json')}
              className={`ui-interactive rounded px-2.5 py-1 ${mode === 'json' ? 'bg-panel-active text-syn-yellow' : 'text-ink-muted hover:text-ink'}`}
            >
              Raw JSON
            </button>
          </div>
          {mode === 'json' && <CopyButton value={rawJson} lang={lang} />}
        </div>
      </header>

      <StackFilterBar lang={lang} query={query} matchCount={matchCount} totalCount={TOTAL_STACK_TOOLS} onChange={setQuery} />

      {selectedSkill && (
        <StackCrossRefPanel
          skill={selectedSkill} lang={lang} stackIndex={stackIndex}
          onOpenFile={onOpenFile} onClose={() => setSkill(null)}
        />
      )}

      {mode === 'structured' ? (
        <StackCategoryGrid
          categories={filteredCategories} lang={lang} stackIndex={stackIndex}
          selectedSkill={selectedSkill} onToggleSkill={(item) => setSkill(selectedSkill === item ? null : item)}
        />
      ) : (
        <StackRawJson rawJson={rawJson} />
      )}
    </div>
  );
}
