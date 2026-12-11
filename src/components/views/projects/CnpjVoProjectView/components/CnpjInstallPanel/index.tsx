'use client';

import { ComparisonTable, NpmInstall, NpxBuilder, SegmentedControl } from './components';
import type { CnpjInstallPanelProps, InstallMode } from './types';
import { useCnpjInstall } from './useCnpjInstall';

export function CnpjInstallPanel({ lang }: CnpjInstallPanelProps) {
  const isEn = lang === 'en';
  const s = useCnpjInstall();
  const modes: Array<{ id: InstallMode; label: string }> = [
    { id: 'npm', label: isEn ? 'npm package' : 'Pacote npm' },
    { id: 'npx', label: isEn ? 'npx (copy source)' : 'npx (copiar código)' },
  ];

  return (
    <section className="glass-panel space-y-5 rounded-[var(--radius-panel)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-mono text-xs font-medium text-ink-secondary">
          {isEn ? 'Install, your way' : 'Instale do seu jeito'}
        </h2>
        <SegmentedControl
          label={isEn ? 'Install mode' : 'Modo de instalação'}
          options={modes}
          value={s.mode}
          onChange={s.setMode}
        />
      </div>

      {s.mode === 'npm' ? (
        <NpmInstall lang={lang} manager={s.manager} command={s.npmCommand} onManagerChange={s.setManager} />
      ) : (
        <NpxBuilder
          lang={lang}
          selected={s.selected}
          autoDeps={s.autoDeps}
          dir={s.dir}
          dryRun={s.dryRun}
          command={s.npxCommand}
          zodCommand={s.zodCommand}
          tree={s.tree}
          onToggleModule={s.toggleModule}
          onDirChange={s.setDir}
          onDryRunChange={s.setDryRun}
        />
      )}

      <ComparisonTable lang={lang} />
    </section>
  );
}
