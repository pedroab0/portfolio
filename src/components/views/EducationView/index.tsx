'use client';

import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { ViewHeader } from '@/components/ui/ViewHeader';
import { PROFILE } from '@/data/workspace';
import { CREDLY_PROFILE_URL } from '@/lib/credly';
import { CertificatesList, CredlyBadgeGrid } from './components';
import type { EducationViewProps } from './types';

export function EducationView({ lang, credlyBadges, credlySource }: EducationViewProps) {
  return (
    <div className="mx-auto w-full max-w-[1060px] space-y-6 px-4 py-6 sm:px-7 sm:py-8">
      <ViewHeader
        path="education.md"
        pathColorClass="text-syn-blue"
        title={lang === 'en' ? 'Education & Certifications' : 'Formação e Certificações'}
        description={
          lang === 'en'
            ? 'Academic degree, verified digital badges synced from Credly, and technical course certificates.'
            : 'Formação acadêmica, badges digitais sincronizados do Credly e certificados de cursos técnicos.'
        }
        rightSlot={
          <a
            href={CREDLY_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ui-interactive inline-flex items-center gap-1.5 rounded-[var(--radius-control)] border border-hairline bg-panel px-2.5 py-1 text-xs text-ink-secondary hover:border-hairline-strong hover:bg-panel-hover hover:text-ink"
          >
            <span>
              {credlySource === 'live'
                ? lang === 'en'
                  ? 'Credly synced'
                  : 'Sincronizado com Credly'
                : 'Credly'}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-ink-dim" strokeWidth={1.65} aria-hidden="true" />
          </a>
        }
      />

      <section className="space-y-3">
        <h2 className="text-xs font-medium text-ink-muted">
          {lang === 'en' ? 'Academic degree' : 'Graduação'}
        </h2>
        <article className="glass-panel flex flex-col gap-3 rounded-[var(--radius-panel)] p-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3.5">
            <GraduationCap
              className="mt-0.5 h-5 w-5 shrink-0 text-syn-cyan"
              strokeWidth={1.65}
              aria-hidden="true"
            />
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-ink">
                {PROFILE.education.degree[lang]}
              </h3>
              <p className="text-sm text-ink-secondary">{PROFILE.education.school}</p>
              <p className="text-xs leading-relaxed text-ink-muted">
                {lang === 'en'
                  ? 'Undergraduate program focused on software engineering, algorithms, data structures, and web application development.'
                  : 'Curso superior tecnológico focado em engenharia de software, algoritmos, estruturas de dados e desenvolvimento de aplicações web.'}
              </p>
            </div>
          </div>
          <span className="tnum shrink-0 font-mono text-xs text-syn-cyan">
            {PROFILE.education.period[lang]}
          </span>
        </article>
      </section>

      <CredlyBadgeGrid lang={lang} badges={credlyBadges} />
      <CertificatesList lang={lang} />
    </div>
  );
}
