'use client';

import { ArrowUpRight, Download, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons';
import { CopyButton } from '@/components/ui/CopyButton';
import { PROFILE, UI_COPY } from '@/data/workspace';
import type { IdentityActionBarProps } from './types';

export function IdentityActionBar({
  lang,
  onOpenContact,
  onDownloadCv,
}: IdentityActionBarProps) {
  const t = UI_COPY[lang];

  return (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      <button
        type="button"
        onClick={onDownloadCv}
        className="ui-interactive inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-control)] border border-hairline-strong bg-panel px-2.5 text-xs font-medium text-ink hover:border-syn-cyan hover:bg-panel-hover hover:text-syn-cyan active:translate-y-px"
      >
        <Download className="h-3.5 w-3.5 text-syn-cyan" strokeWidth={1.75} aria-hidden="true" />
        <span>{t.downloadCv}</span>
      </button>

      <a
        href={PROFILE.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="ui-interactive inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-control)] border border-hairline bg-panel px-2.5 text-xs font-medium text-ink-secondary hover:border-hairline-strong hover:bg-panel-hover hover:text-ink active:translate-y-px"
      >
        <GitHubIcon className="h-3.5 w-3.5 text-ink-muted" />
        <span>GitHub</span>
        <ArrowUpRight className="h-3 w-3 text-ink-dim" strokeWidth={1.65} aria-hidden="true" />
      </a>

      <a
        href={PROFILE.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="ui-interactive inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-control)] border border-hairline bg-panel px-2.5 text-xs font-medium text-ink-secondary hover:border-hairline-strong hover:bg-panel-hover hover:text-ink active:translate-y-px"
      >
        <LinkedInIcon className="h-3.5 w-3.5 text-syn-blue" />
        <span>LinkedIn</span>
        <ArrowUpRight className="h-3 w-3 text-ink-dim" strokeWidth={1.65} aria-hidden="true" />
      </a>

      <CopyButton value={PROFILE.email} lang={lang} label={PROFILE.email} className="h-9 px-2.5 text-xs" />

      <button
        type="button"
        onClick={onOpenContact}
        className="ui-interactive inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-control)] border border-hairline bg-panel px-2.5 text-xs font-medium text-ink-secondary hover:border-hairline-strong hover:bg-panel-hover hover:text-ink active:translate-y-px"
      >
        <Mail className="h-3.5 w-3.5 text-syn-green" strokeWidth={1.65} aria-hidden="true" />
        <span>contact.sh</span>
      </button>
    </div>
  );
}
