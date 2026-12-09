'use client';

import { ArrowUpRight, Download, Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons';
import { CopyButton } from '@/components/ui/CopyButton';
import { PROFILE, UI_COPY } from '@/data/workspace';
import type { ContactChannelsCardProps } from './types';

export function ContactChannelsCard({ lang, onDownloadCv }: ContactChannelsCardProps) {
  const t = UI_COPY[lang];

  return (
    <div className="glass-panel divide-y divide-hairline-subtle overflow-hidden rounded-[var(--radius-panel)]">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div className="flex items-center gap-3">
          <Mail className="h-4 w-4 text-syn-cyan" strokeWidth={1.65} aria-hidden="true" />
          <div>
            <p className="text-xs text-ink-muted">Email</p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-mono text-sm font-medium text-ink hover:text-syn-cyan"
            >
              {PROFILE.email}
            </a>
          </div>
        </div>
        <CopyButton value={PROFILE.email} lang={lang} />
      </div>

      <a
        href={PROFILE.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="ui-interactive flex items-center justify-between gap-3 px-5 py-4 hover:bg-panel-hover"
      >
        <div className="flex items-center gap-3">
          <GitHubIcon className="h-4 w-4 text-ink-secondary" />
          <div>
            <p className="text-xs text-ink-muted">GitHub</p>
            <p className="text-sm font-medium text-ink">
              {PROFILE.githubUrl.replace(/^https?:\/\//, '')}
            </p>
          </div>
        </div>
        <ArrowUpRight className="h-4 w-4 text-ink-dim" strokeWidth={1.65} aria-hidden="true" />
      </a>

      <a
        href={PROFILE.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="ui-interactive flex items-center justify-between gap-3 px-5 py-4 hover:bg-panel-hover"
      >
        <div className="flex items-center gap-3">
          <LinkedInIcon className="h-4 w-4 text-syn-blue" />
          <div>
            <p className="text-xs text-ink-muted">LinkedIn</p>
            <p className="text-sm font-medium text-ink">
              {PROFILE.linkedinUrl.replace(/^https?:\/\//, '')}
            </p>
          </div>
        </div>
        <ArrowUpRight className="h-4 w-4 text-ink-dim" strokeWidth={1.65} aria-hidden="true" />
      </a>

      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div className="flex items-center gap-3">
          <MapPin className="h-4 w-4 text-syn-green" strokeWidth={1.65} aria-hidden="true" />
          <div>
            <p className="text-xs text-ink-muted">
              {lang === 'en' ? 'Location & Availability' : 'Localização e Disponibilidade'}
            </p>
            <p className="text-sm text-ink">
              <span>{PROFILE.location[lang]}</span>
              <span className="ml-2 text-syn-green">{PROFILE.availability[lang]}</span>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onDownloadCv}
          className="ui-interactive inline-flex h-9 items-center gap-2 rounded-[var(--radius-control)] bg-ink px-3.5 text-xs font-medium text-ink-inverse hover:opacity-90 active:translate-y-px"
        >
          <Download className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>{t.downloadCv}</span>
        </button>
      </div>
    </div>
  );
}
