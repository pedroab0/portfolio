import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { formatIssuedDate } from './formatDate';
import type { CredlyBadgeGridProps } from './types';

export function CredlyBadgeGrid({ lang, badges }: CredlyBadgeGridProps) {
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xs font-medium text-ink-muted">
          {lang === 'en' ? 'Verified Credly badges' : 'Badges verificados no Credly'}
        </h2>
        <span className="tnum text-xs text-ink-dim">
          {badges.length} {lang === 'en' ? 'credentials' : 'credenciais'}
        </span>
      </div>

      {badges.length === 0 ? (
        <p className="glass-panel rounded-[var(--radius-panel)] p-4 text-xs text-ink-muted">
          {lang === 'en'
            ? 'No Credly badges available right now.'
            : 'Nenhum badge do Credly disponível no momento.'}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {badges.map((badge) => (
            <a
              key={badge.id}
              href={badge.publicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel ui-interactive group flex min-w-0 items-start gap-4 rounded-[var(--radius-panel)] p-4 hover:border-hairline-strong hover:bg-panel-hover active:translate-y-px"
            >
              {badge.imageUrl && (
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-hairline-subtle bg-canvas p-1">
                  <Image
                    src={badge.imageUrl}
                    alt=""
                    width={56}
                    height={56}
                    unoptimized
                    className="h-14 w-14 object-contain"
                  />
                </div>
              )}

              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold leading-snug text-ink group-hover:text-syn-cyan">
                    {badge.name}
                  </h3>
                  <ArrowUpRight
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-dim group-hover:text-ink"
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                  <span className="font-medium text-ink-secondary">{badge.issuer}</span>
                  {badge.issuedAt && (
                    <span className="tnum font-mono text-[11px] text-ink-muted">
                      {formatIssuedDate(badge.issuedAt, lang)}
                    </span>
                  )}
                </div>

                {badge.skills.length > 0 && (
                  <ul
                    className="flex flex-wrap gap-1.5 pt-1"
                    aria-label={lang === 'en' ? 'Badge skills' : 'Competências do badge'}
                  >
                    {badge.skills.slice(0, 4).map((skill) => (
                      <li
                        key={skill}
                        className="rounded border border-hairline bg-canvas px-2 py-0.5 text-[11px] text-ink-muted"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
