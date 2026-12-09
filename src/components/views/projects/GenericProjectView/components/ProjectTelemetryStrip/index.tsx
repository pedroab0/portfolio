import { DownloadCounter } from '@/components/ui/DownloadCounter';
import { formatCompactNumber } from '@/lib/downloads';
import type { ProjectLiveMeta } from '@/types/projects';
import type { Lang } from '@/types/workspace';
import type { ProjectTelemetryStripProps } from './types';

const UTC_DATE_FORMATTERS = {
  en: new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }),
  pt: new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }),
} as const;

const SOURCE_STYLE: Record<ProjectLiveMeta['source'], { badge: string; label: Record<Lang, string> }> = {
  live: { badge: 'bg-tint-green text-syn-green', label: { en: 'Live telemetry', pt: 'Telemetria ao vivo' } },
  partial: { badge: 'bg-tint-yellow text-syn-yellow', label: { en: 'Partial sync', pt: 'Sincronização parcial' } },
  fallback: { badge: 'bg-panel text-ink-muted', label: { en: 'Cached snapshot', pt: 'Snapshot em cache' } },
};

function formatUtcDate(iso: string | null, lang: Lang): string | null {
  if (!iso) return null;
  const parsed = new Date(iso);
  return Number.isNaN(parsed.getTime()) ? null : UTC_DATE_FORMATTERS[lang].format(parsed);
}

function buildTelemetryItems(live: ProjectLiveMeta, lang: Lang) {
  const isEn = lang === 'en';
  const release = live.latestRelease ?? (live.npmVersion ? `v${live.npmVersion}` : null);
  const updated = formatUtcDate(live.pushedAt, lang);
  const items: Array<{ id: string; label: string; value: string }> = [];

  if (live.stars !== null) {
    items.push({ id: 'stars', label: isEn ? 'GitHub stars' : 'Estrelas no GitHub', value: formatCompactNumber(live.stars) });
  }
  if (release) {
    items.push({ id: 'release', label: isEn ? 'Latest release' : 'Última release', value: release });
  }
  if (live.dependencyCount !== null) {
    items.push({
      id: 'deps',
      label: isEn ? 'Dependencies' : 'Dependências',
      value: live.dependencyCount === 0 ? '0 deps' : String(live.dependencyCount),
    });
  }
  if (live.license) {
    items.push({ id: 'license', label: isEn ? 'License' : 'Licença', value: live.license });
  }
  if (updated) {
    items.push({ id: 'updated', label: isEn ? 'Last updated' : 'Última atualização', value: updated });
  }
  return items;
}

export function ProjectTelemetryStrip({ lang, project }: ProjectTelemetryStripProps) {
  const { live } = project;
  const sourceBadge = SOURCE_STYLE[live.source];
  const items = buildTelemetryItems(live, lang);

  return (
    <section
      aria-label={lang === 'en' ? 'Repository telemetry' : 'Telemetria do repositório'}
      className="glass-panel space-y-4 rounded-[var(--radius-panel)] p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <h2 className="font-mono text-xs font-medium text-ink-secondary">
          {lang === 'en' ? 'Repository telemetry' : 'Telemetria do repositório'}
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          {live.downloads && live.downloads.total > 0 && (
            <DownloadCounter
              stats={live.downloads}
              lang={lang}
              accent={project.accent}
              registryLabel={project.npmPackage ? 'npm' : undefined}
            />
          )}
          <span className={`rounded border border-hairline px-2.5 py-1 text-[11px] font-medium ${sourceBadge.badge}`}>
            {sourceBadge.label[lang]}
          </span>
        </div>
      </div>

      {items.length > 0 && (
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {items.map((item) => (
            <div key={item.id} className="rounded-[var(--radius-control)] border border-hairline bg-canvas px-3 py-2.5">
              <dt className="text-[11px] text-ink-dim">{item.label}</dt>
              <dd className="tnum mt-1 truncate font-mono text-sm font-medium text-ink">{item.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
