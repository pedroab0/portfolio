'use client';

import { ArrowUpRight } from 'lucide-react';
import { LINKEDIN_CERTIFICATES } from '@/data/workspace';
import type { CertificatesListProps } from './types';

export function CertificatesList({ lang }: CertificatesListProps) {
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xs font-medium text-ink-muted">
          {lang === 'en' ? 'Courses & certificates' : 'Cursos e certificados'}
        </h2>
        <span className="tnum text-xs text-ink-dim">
          {LINKEDIN_CERTIFICATES.length} {lang === 'en' ? 'certificates' : 'certificados'}
        </span>
      </div>

      <div className="glass-panel divide-y divide-hairline-subtle overflow-hidden rounded-[var(--radius-panel)]">
        {LINKEDIN_CERTIFICATES.map((cert) => (
          <a
            key={cert.id}
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ui-interactive group flex flex-wrap items-center justify-between gap-3 px-4 py-3 hover:bg-panel-hover"
          >
            <div className="min-w-0 flex-1 space-y-0.5">
              <p className="text-sm font-medium text-ink group-hover:text-syn-cyan">
                {cert.name[lang]}
              </p>
              <p className="text-xs text-ink-muted">{cert.authority}</p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="tnum font-mono text-xs text-ink-muted">{cert.date[lang]}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-ink-dim group-hover:text-ink"
                strokeWidth={1.65}
                aria-hidden="true"
              />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
