'use client';

import { Check } from 'lucide-react';
import { CommandPill } from '@/components/ui/CommandPill';
import type { LocalizedText } from '@/data/workspace';
import type { BreuCliMode } from '@/lib/breuCli';
import type { CliOutputsPreviewProps } from './types';

const MODE_LABELS: Record<BreuCliMode, LocalizedText> = {
  list: {
    en: 'Lists detection status and target paths without writing files',
    pt: 'Lista status de detecção e caminhos de destino sem gravar arquivos',
  },
  interactive: {
    en: 'Opens interactive menu (arrows, j/k, 1-7, Space, a, Enter, ESC)',
    pt: 'Abre o menu interativo (setas, j/k, 1-7, Espaço, a, Enter, ESC)',
  },
  detected: {
    en: 'Installs automatically for every tool detected on your machine',
    pt: 'Instala automaticamente para cada ferramenta detectada na máquina',
  },
  'dry-run': {
    en: 'Dry-run preview of resolved targets without modifying files',
    pt: 'Prévia dry-run dos destinos resolvidos sem modificar arquivos',
  },
  symlink: {
    en: 'Theme files symlinked directly to target directories',
    pt: 'Arquivos de tema vinculados via symlink aos diretórios de destino',
  },
  'symlink-mixed': {
    en: 'Theme files symlinked to targets (VS Code installs extension via CLI)',
    pt: 'Arquivos de tema via symlink (VS Code instala a extensão via CLI)',
  },
  copy: {
    en: 'Files written and post-install activation checks',
    pt: 'Arquivos gravados e verificações pós-instalação',
  },
};

export function CliOutputsPreview({ lang, result }: CliOutputsPreviewProps) {
  const isEn = lang === 'en';

  return (
    <div className="space-y-3">
      <CommandPill command={result.command} lang={lang} iconColorClass="text-syn-green" fullWidth />

      {result.globalInstallCommand && (
        <p className="text-xs text-ink-muted">
          {isEn ? 'Requires global install:' : 'Requer instalação global:'}{' '}
          <code className="font-mono text-ink-secondary">{result.globalInstallCommand}</code>
        </p>
      )}

      <div className="rounded-[var(--radius-control)] border border-hairline bg-canvas p-3">
        <p className="mb-2 text-xs text-ink-muted">{MODE_LABELS[result.mode][lang]}</p>
        <ul className="space-y-1.5 text-[11px]">
          {result.outputs.map((entry) => (
            <li
              key={entry.toolId}
              className="flex flex-col gap-0.5 border-l border-hairline pl-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3"
            >
              <span className="inline-flex flex-wrap items-center gap-1.5 text-ink-secondary">
                <Check className="h-3 w-3 shrink-0 text-syn-green" strokeWidth={2.2} aria-hidden="true" />
                <span className="font-medium text-syn-cyan">{entry.name}</span>
                <code className="font-mono text-ink-muted">{entry.path[lang]}</code>
              </span>
              <span className="text-[11px] text-ink-dim">{entry.activation[lang]}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
