'use client';

import { Download, Menu, PanelLeft } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons';
import { PROFILE, UI_COPY } from '@/data/workspace';
import { LanguageToggle, SearchTrigger } from './components';
import type { TitleBarProps } from './types';

export function TitleBar({
  lang,
  sidebarOpen,
  mobileDrawerOpen,
  onToggleSidebar,
  onOpenMobileDrawer,
  onOpenPalette,
  onSelectLang,
  onDownloadCv,
}: TitleBarProps) {
  const t = UI_COPY[lang];

  return (
    <header className="glass-chrome chrome-noselect sticky top-0 z-20 flex h-12 shrink-0 items-center justify-between gap-2 border-b border-hairline px-3 md:h-11">
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenMobileDrawer}
          aria-label={t.toggleSidebar}
          aria-expanded={mobileDrawerOpen}
          aria-controls="mobile-explorer-drawer"
          className="ui-interactive inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-control)] border border-hairline bg-panel text-ink-secondary hover:text-ink md:hidden"
        >
          <Menu className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
        </button>

        <div className="group hidden items-center gap-1.5 pl-1 md:flex" aria-hidden="true">
          <span className="ui-interactive h-2.5 w-2.5 rounded-full bg-panel-active group-hover:bg-syn-red" />
          <span className="ui-interactive h-2.5 w-2.5 rounded-full bg-panel-active group-hover:bg-syn-yellow" />
          <span className="ui-interactive h-2.5 w-2.5 rounded-full bg-panel-active group-hover:bg-syn-green" />
        </div>

        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={t.toggleSidebar}
          aria-pressed={sidebarOpen}
          className="ui-interactive hidden h-7 w-7 items-center justify-center rounded-[var(--radius-control)] text-ink-muted hover:bg-panel-hover hover:text-ink md:inline-flex"
        >
          <PanelLeft className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />
        </button>

        <span className="shrink-0 font-mono text-xs text-ink-secondary">
          <span className="font-medium text-ink">pedroab0</span>
          <span className="hidden text-ink-dim sm:inline"> / portfolio.breu</span>
        </span>
      </div>

      <SearchTrigger lang={lang} onOpenPalette={onOpenPalette} />

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <LanguageToggle lang={lang} onSelectLang={onSelectLang} />

        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={lang === 'en' ? 'GitHub profile' : 'Perfil no GitHub'}
          className="ui-interactive hidden h-8 w-8 items-center justify-center rounded-[var(--radius-control)] border border-hairline-subtle text-ink-muted hover:border-hairline hover:bg-panel-hover hover:text-ink lg:inline-flex"
        >
          <GitHubIcon className="h-4 w-4" />
        </a>

        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={lang === 'en' ? 'LinkedIn profile' : 'Perfil no LinkedIn'}
          className="ui-interactive hidden h-8 w-8 items-center justify-center rounded-[var(--radius-control)] border border-hairline-subtle text-ink-muted hover:border-hairline hover:bg-panel-hover hover:text-ink lg:inline-flex"
        >
          <LinkedInIcon className="h-4 w-4" />
        </a>

        <button
          type="button"
          onClick={onDownloadCv}
          className="ui-interactive hidden h-8 items-center gap-1.5 rounded-[var(--radius-control)] bg-ink px-2.5 text-xs font-medium text-ink-inverse hover:opacity-90 active:translate-y-px sm:inline-flex"
        >
          <Download className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>{t.downloadCv}</span>
        </button>
      </div>
    </header>
  );
}
