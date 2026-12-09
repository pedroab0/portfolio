'use client';

import { PROFILE } from '@/data/workspace';
import { IdentityActionBar } from './components';
import type { IdentityHeaderProps } from './types';

export function IdentityHeader({
  lang,
  onSelectSkill,
  onOpenContact,
  onDownloadCv,
}: IdentityHeaderProps) {
  return (
    <header className="glass-panel flex flex-col justify-between gap-4 rounded-[var(--radius-panel)] p-5 sm:p-6 lg:col-span-9">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs text-syn-comment">
            // {PROFILE.handle} / {PROFILE.location[lang]}
          </p>
          <span
            role="status"
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-tint-green px-2.5 py-1 text-xs font-medium text-syn-green"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-syn-green" aria-hidden="true" />
            <span>{PROFILE.availability[lang]}</span>
          </span>
        </div>

        <div className="space-y-2.5">
          <h1 className="min-w-0 break-words text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {PROFILE.name}
          </h1>

          <div className="flex flex-wrap items-center gap-2 text-sm text-ink-secondary">
            <span className="font-medium text-ink">{PROFILE.role[lang]}</span>
            <span className="text-ink-dim" aria-hidden="true">/</span>
            <ul
              className="flex flex-wrap items-center gap-1.5"
              aria-label={lang === 'en' ? 'Core stack' : 'Stack principal'}
            >
              {PROFILE.stackSummary.map((tech) => (
                <li key={tech}>
                  <button
                    type="button"
                    onClick={() => onSelectSkill(tech)}
                    title={
                      lang === 'en'
                        ? `Trace ${tech} in stack.json`
                        : `Rastrear ${tech} em stack.json`
                    }
                    className="ui-interactive rounded border border-hairline bg-canvas px-2 py-0.5 font-mono text-xs text-ink-secondary hover:border-syn-cyan/60 hover:text-syn-cyan"
                  >
                    {tech}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <p className="max-w-[70ch] text-sm leading-relaxed text-ink-muted sm:text-base">
            {PROFILE.bio[lang]}
          </p>
        </div>
      </div>

      <IdentityActionBar
        lang={lang}
        onOpenContact={onOpenContact}
        onDownloadCv={onDownloadCv}
      />
    </header>
  );
}
