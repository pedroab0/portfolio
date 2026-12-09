'use client';

import type { LucideIcon } from 'lucide-react';
import { Briefcase, FolderKanban, Home, Mail } from 'lucide-react';
import { UI_COPY, type FileId } from '@/data/workspace';
import type { MobileSection } from '@/types/workspace';
import type { MobileDockProps } from './types';

const DOCK_ITEMS: Array<{
  section: MobileSection;
  fileId: FileId;
  Icon: LucideIcon;
  activeColorClass: string;
}> = [
  { section: 'overview', fileId: 'overview.md', Icon: Home, activeColorClass: 'text-syn-cyan' },
  {
    section: 'projects',
    fileId: 'projects/swr-catalyst.ts',
    Icon: FolderKanban,
    activeColorClass: 'text-syn-green',
  },
  {
    section: 'career',
    fileId: 'career/kivid.log',
    Icon: Briefcase,
    activeColorClass: 'text-syn-purple',
  },
  { section: 'contact', fileId: 'contact.sh', Icon: Mail, activeColorClass: 'text-syn-orange' },
];

export function MobileDock({ lang, activeSection, onOpenFile }: MobileDockProps) {
  const t = UI_COPY[lang];

  return (
    <nav
      aria-label={lang === 'en' ? 'Mobile workspace navigation' : 'Navegação mobile do workspace'}
      className="breu-mobile-dock glass-chrome safe-pb fixed inset-x-0 bottom-0 z-30 border-t border-hairline px-2 pt-1.5 md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
        {DOCK_ITEMS.map(({ section, fileId, Icon, activeColorClass }) => {
          const isActive = activeSection === section;
          return (
            <button
              key={section}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onOpenFile(fileId)}
              className={`ui-interactive flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-[var(--radius-control)] text-[11px] ${
                isActive ? `bg-panel-active ${activeColorClass}` : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              <span>{t.mobileNav[section]}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
