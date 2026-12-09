import { Download } from 'lucide-react';
import { PROJECT_ACCENT_STYLES } from '@/data/accents';
import { formatDownloadNumber } from '@/lib/downloads';
import type { DownloadCounterProps } from './types';

export function DownloadCounter({
  stats,
  lang,
  accent = 'green',
  registryLabel,
}: DownloadCounterProps) {
  const formattedTotal = formatDownloadNumber(stats.total, lang);
  const label =
    lang === 'en'
      ? registryLabel
        ? `total ${registryLabel} downloads`
        : 'total downloads'
      : registryLabel
        ? `downloads totais (${registryLabel})`
        : 'downloads totais';

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className={`tnum inline-flex items-center gap-1.5 rounded border border-hairline px-2.5 py-1 font-mono text-xs font-medium ${PROJECT_ACCENT_STYLES[accent].badge}`}
      >
        <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        <span>{formattedTotal}</span>
        <span className="font-sans text-[11px] font-normal opacity-90">{label}</span>
      </span>

      {stats.breakdown && stats.breakdown.length > 0 && (
        <div className="tnum inline-flex flex-wrap items-center divide-x divide-hairline-subtle rounded border border-hairline bg-panel font-mono text-[11px] text-ink-muted">
          {stats.breakdown.map((item) => (
            <span key={item.label} className="inline-flex items-center gap-1 px-2 py-1">
              <span>{item.label}</span>
              <span className="text-ink-secondary">{formatDownloadNumber(item.count, lang)}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
