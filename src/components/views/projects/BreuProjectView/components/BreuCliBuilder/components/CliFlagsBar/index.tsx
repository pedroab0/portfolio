'use client';

import type { CliFlagsBarProps } from './types';

export function CliFlagsBar({
  lang,
  flags,
  canUseLocalScope,
  canUseSymlink,
  onFlagsChange,
}: CliFlagsBarProps) {
  const isEn = lang === 'en';
  const { runner, scope, symlink, dryRun, listOnly } = flags;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div
        role="group"
        aria-label={isEn ? 'CLI runner' : 'Executável da CLI'}
        className="inline-flex rounded-[var(--radius-control)] border border-hairline bg-canvas p-0.5 font-mono text-[11px]"
      >
        <button
          type="button"
          aria-pressed={runner === 'npx'}
          onClick={() => onFlagsChange({ runner: 'npx' })}
          className={`ui-interactive whitespace-nowrap rounded px-2.5 py-1 ${
            runner === 'npx' ? 'bg-panel-active text-syn-cyan' : 'text-ink-muted hover:text-ink'
          }`}
        >
          npx
        </button>
        <button
          type="button"
          aria-pressed={runner === 'global'}
          onClick={() => onFlagsChange({ runner: 'global' })}
          className={`ui-interactive whitespace-nowrap rounded px-2.5 py-1 ${
            runner === 'global' ? 'bg-panel-active text-syn-cyan' : 'text-ink-muted hover:text-ink'
          }`}
        >
          breu
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted">
        <label className={`flex items-center gap-1.5 ${canUseLocalScope ? 'cursor-pointer' : 'cursor-not-allowed opacity-45'}`}>
          <input
            type="checkbox"
            checked={scope === 'local' && canUseLocalScope}
            disabled={!canUseLocalScope}
            onChange={(e) => onFlagsChange({ scope: e.target.checked ? 'local' : 'global' })}
            className="accent-syn-purple"
          />
          <span>--local</span>
        </label>
        <label className={`flex items-center gap-1.5 ${canUseSymlink ? 'cursor-pointer' : 'cursor-not-allowed opacity-45'}`}>
          <input
            type="checkbox"
            checked={symlink && canUseSymlink}
            disabled={!canUseSymlink}
            onChange={(e) => onFlagsChange({ symlink: e.target.checked })}
            className="accent-syn-purple"
          />
          <span>--symlink</span>
        </label>
        <label className={`flex items-center gap-1.5 ${listOnly ? 'cursor-not-allowed opacity-45' : 'cursor-pointer'}`}>
          <input
            type="checkbox"
            checked={dryRun && !listOnly}
            disabled={listOnly}
            onChange={(e) => onFlagsChange({ dryRun: e.target.checked })}
            className="accent-syn-purple"
          />
          <span>--dry-run</span>
        </label>
        <label className="flex cursor-pointer items-center gap-1.5">
          <input
            type="checkbox"
            checked={listOnly}
            onChange={(e) => onFlagsChange({ listOnly: e.target.checked })}
            className="accent-syn-purple"
          />
          <span>--list</span>
        </label>
      </div>
    </div>
  );
}
