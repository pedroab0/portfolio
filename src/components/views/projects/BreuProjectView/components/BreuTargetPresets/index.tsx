'use client';

import { useId, useState, type KeyboardEvent } from 'react';
import { BREU_TARGET_PRESETS, BREU_TOOL_TARGETS, type BreuToolTarget } from '@/data/workspace';
import { buildBreuSingleToolCommand } from '@/lib/breuCli';
import type { BreuTargetPresetsProps } from './types';

export function BreuTargetPresets({ lang }: BreuTargetPresetsProps) {
  const [activeTool, setActiveTool] = useState<BreuToolTarget>('T3 Code');
  const panelId = useId();
  const preset = BREU_TARGET_PRESETS[activeTool];

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const len = BREU_TOOL_TARGETS.length;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveTool(BREU_TOOL_TARGETS[(index + 1) % len]);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTool(BREU_TOOL_TARGETS[(index - 1 + len) % len]);
    }
  }

  return (
    <section className="glass-panel overflow-hidden rounded-[var(--radius-panel)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-4 py-2.5">
        <h2 className="font-mono text-xs font-medium text-ink-secondary">
          {lang === 'en'
            ? `Generated target presets (${BREU_TOOL_TARGETS.length} tools)`
            : `Alvos gerados pela CLI (${BREU_TOOL_TARGETS.length} ferramentas)`}
        </h2>
        <div
          className="flex flex-wrap gap-1"
          role="tablist"
          aria-label={lang === 'en' ? 'Breu supported tools' : 'Ferramentas suportadas pelo Breu'}
        >
          {BREU_TOOL_TARGETS.map((tool, index) => (
            <button
              key={tool}
              type="button"
              role="tab"
              aria-selected={activeTool === tool}
              aria-controls={panelId}
              tabIndex={activeTool === tool ? 0 : -1}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              onClick={() => setActiveTool(tool)}
              className={`ui-interactive inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-xs ${
                activeTool === tool
                  ? 'bg-panel-active text-syn-cyan'
                  : 'text-ink-muted hover:bg-panel-hover hover:text-ink'
              }`}
            >
              <span>{tool}</span>
              {BREU_TARGET_PRESETS[tool].isNew && (
                <span className="h-1.5 w-1.5 rounded-full bg-syn-purple" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div id={panelId} role="tabpanel" className="bg-canvas px-4 py-4 font-mono text-xs leading-6 text-ink-secondary">
        <pre className="breu-scroll overflow-x-auto">
          <code>
            <span className="text-syn-comment">{preset.comment}</span>
            {'\n'}
            {preset.shellLine ? (
              <>
                <span className="text-syn-green">➜</span>{' '}
                <span className="text-syn-cyan">{preset.shellLine.dir}</span>{' '}
                <span className="text-syn-pink">{preset.shellLine.branch}</span>{' '}
                <span className="text-ink">{preset.shellLine.command}</span>
              </>
            ) : (
              preset.entries.map((entry) => (
                <span key={entry.key} className="block">
                  <span className="text-syn-cyan">{entry.key}</span>
                  <span className="text-syn-pink">:</span>{' '}
                  <span className="text-syn-yellow">{entry.value}</span>
                  {entry.sep && <span className="text-syn-pink">{entry.sep}</span>}
                </span>
              ))
            )}
          </code>
        </pre>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline bg-chrome px-4 py-2 text-xs text-ink-muted">
        <span className="text-ink-secondary">{preset.note[lang]}</span>
        <code className="shrink-0 font-mono text-[11px] text-syn-cyan">
          {buildBreuSingleToolCommand(preset.cliToolId)}
        </code>
      </div>
    </section>
  );
}
