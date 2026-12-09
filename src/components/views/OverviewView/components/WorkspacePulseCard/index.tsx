'use client';

import { Command, Terminal } from 'lucide-react';
import { CAREER_ENTRIES, TOTAL_STACK_TOOLS } from '@/data/workspace';
import { formatCompactNumber } from '@/lib/downloads';
import { computeYearsOfExperience } from '@/lib/workspace';
import type { WorkspacePulseCardProps } from './types';

interface PulseMetric {
  value: string; label: string; sub: string; tone: string;
}

const TOTAL_PRODUCTS_SHIPPED = CAREER_ENTRIES.reduce(
  (sum, entry) => sum + entry.productsShipped,
  0
);

export function WorkspacePulseCard({
  lang,
  projects,
  onRunInTerminal,
  onOpenPalette,
}: WorkspacePulseCardProps) {
  const isEn = lang === 'en';
  const totalDownloads = projects.reduce(
    (sum, project) => sum + (project.live.downloads?.total ?? 0),
    0
  );
  const yearsOfExperience = computeYearsOfExperience(CAREER_ENTRIES);

  const metrics: PulseMetric[] = [
    {
      value: totalDownloads > 0 ? formatCompactNumber(totalDownloads) : isEn ? 'Live' : 'Ao vivo',
      label: 'Downloads', sub: 'OSS', tone: 'text-syn-purple',
    },
    { value: String(projects.length), label: 'Open Source', sub: 'npm & CLI', tone: 'text-syn-blue' },
    { value: '1M+', label: isEn ? 'Users' : 'Usuários', sub: 'Kinvo', tone: 'text-syn-green' },
    { value: yearsOfExperience, label: isEn ? 'Years' : 'Anos', sub: `${CAREER_ENTRIES.length} ${isEn ? 'cos.' : 'empr.'}`, tone: 'text-syn-cyan' },
    { value: String(TOTAL_PRODUCTS_SHIPPED), label: isEn ? 'Products' : 'Produtos', sub: isEn ? 'shipped' : 'em prod.', tone: 'text-syn-orange' },
    { value: String(TOTAL_STACK_TOOLS), label: 'Stack', sub: isEn ? 'tools' : 'itens', tone: 'text-syn-yellow' },
  ];

  return (
    <aside
      aria-label={isEn ? 'Workspace telemetry' : 'Resumo do workspace'}
      className="glass-panel flex flex-col justify-between overflow-hidden rounded-[var(--radius-panel)] lg:col-span-3"
    >
      <div className="grid flex-1 grid-cols-3 gap-px bg-hairline-subtle sm:grid-cols-6 lg:grid-cols-2">
        {metrics.map((m) => (
          <div key={m.label} className="flex min-w-0 flex-col justify-center gap-0.5 bg-panel px-3 py-2.5">
            <span className={`tnum font-mono text-base font-semibold leading-none tracking-tight ${m.tone}`}>
              {m.value}
            </span>
            <div className="min-w-0">
              <span className="block truncate text-[11px] font-medium text-ink">{m.label}</span>
              <span className="block truncate text-[10px] text-ink-dim">{m.sub}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-1.5 border-t border-hairline bg-chrome p-2">
        <button
          type="button"
          onClick={() => onRunInTerminal('neofetch')}
          className="ui-interactive inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-[var(--radius-control)] border border-hairline bg-panel px-2.5 py-1.5 font-mono text-[11px] text-syn-green hover:border-syn-green/60 hover:bg-panel-hover"
        >
          <Terminal className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span className="truncate">neofetch</span>
        </button>
        <button
          type="button"
          onClick={onOpenPalette}
          aria-label={isEn ? 'Open command palette' : 'Abrir paleta de comandos'}
          className="ui-interactive inline-flex shrink-0 items-center justify-center gap-1 rounded-[var(--radius-control)] border border-hairline bg-panel px-2.5 py-1.5 font-mono text-[11px] text-ink-secondary hover:border-hairline-strong hover:text-ink"
        >
          <Command className="h-3 w-3 text-syn-cyan" strokeWidth={1.75} aria-hidden="true" />
          <span>K</span>
        </button>
      </div>
    </aside>
  );
}
