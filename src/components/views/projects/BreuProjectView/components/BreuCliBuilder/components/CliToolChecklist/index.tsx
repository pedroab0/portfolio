'use client';

import { Check, Square } from 'lucide-react';
import { BREU_CLI_TOOLS } from '@/lib/breuCli';
import type { CliToolChecklistProps } from './types';

export function CliToolChecklist({
  lang,
  version,
  selectedTools,
  detectedOnly,
  listOnly,
  onToggleTool,
  onSelectAll,
  onSelectDetected,
  onSelectAiTools,
  onSelectInteractive,
}: CliToolChecklistProps) {
  const isEn = lang === 'en';
  const total = BREU_CLI_TOOLS.length;
  const presetBtn =
    'ui-interactive whitespace-nowrap rounded border border-hairline bg-panel px-2 py-0.5 text-[11px] hover:border-hairline-strong';

  return (
    <div className="rounded-[var(--radius-control)] border border-hairline bg-canvas p-3.5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="h-2 w-2 rotate-45 bg-syn-cyan" aria-hidden="true" />
          <span className="font-medium text-ink">Breu Theme Installer</span>
          {version && (
            <span className="tnum rounded border border-hairline bg-panel px-1.5 py-0.5 font-mono text-[11px] text-ink-muted">
              {version}
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button type="button" onClick={onSelectAll} className={`${presetBtn} text-ink-secondary hover:text-ink`}>
            {isEn ? `All (${total})` : `Todos (${total})`}
          </button>
          <button
            type="button"
            onClick={onSelectDetected}
            className={`${presetBtn} ${detectedOnly && !listOnly ? 'border-syn-green/50 text-syn-green' : 'text-ink-secondary hover:text-ink'}`}
          >
            {isEn ? 'Detected (--all)' : 'Detectadas (--all)'}
          </button>
          <button type="button" onClick={onSelectAiTools} className={`${presetBtn} text-syn-purple`}>
            {isEn ? 'AI tools' : 'Ferramentas IA'}
          </button>
          <button type="button" onClick={onSelectInteractive} className={`${presetBtn} text-ink-muted hover:text-ink`}>
            {isEn ? 'Interactive' : 'Interativo'}
          </button>
        </div>
      </div>

      <p className="mb-2 text-ink-secondary">
        {isEn
          ? 'Which tools would you like to install Breu for?'
          : 'Para quais ferramentas você deseja instalar o Breu?'}
      </p>

      <div className="space-y-1 border-l border-hairline pl-3">
        {BREU_CLI_TOOLS.map((tool, index) => {
          const isChecked = !listOnly && (detectedOnly || selectedTools.includes(tool.id));
          return (
            <button
              key={tool.id}
              type="button"
              role="checkbox"
              aria-checked={isChecked}
              onClick={() => onToggleTool(tool.id)}
              className={`ui-interactive flex w-full flex-wrap items-center justify-between gap-2 rounded px-2 py-1.5 text-left ${
                isChecked ? 'bg-panel-active text-ink' : 'text-ink-muted hover:bg-panel-hover hover:text-ink-secondary'
              }`}
            >
              <span className="flex items-center gap-2">
                {isChecked ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-syn-green" strokeWidth={2.2} aria-hidden="true" />
                ) : (
                  <Square className="h-3.5 w-3.5 shrink-0 text-ink-dim" strokeWidth={1.7} aria-hidden="true" />
                )}
                <span className="tnum font-mono text-[11px] text-ink-dim">{index + 1}.</span>
                <span className={isChecked ? 'font-medium text-syn-cyan' : 'text-ink-secondary'}>{tool.name}</span>
                {tool.isNew && (
                  <span className="rounded bg-tint-purple px-1.5 py-0.5 text-[10px] font-medium text-syn-purple">
                    {isEn ? 'New' : 'Novo'}
                  </span>
                )}
              </span>
              <span className="text-[11px] text-syn-green">
                {isEn ? 'Detected' : 'Detectado'}: <code className="font-mono">{tool.detectedLabel}</code>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
