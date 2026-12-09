'use client';

import { useWorkspaceCatalog } from '@/hooks/useWorkspaceCatalog';
import {
  CareerStrip,
  FeaturedProjectsGrid,
  IdentityHeader,
  RecommendationSpotlight,
  WorkspacePulseCard,
} from './components';
import type { OverviewViewProps } from './types';

export function OverviewView({
  lang,
  onOpenFile,
  onSelectSkill,
  onDownloadCv,
  onRunInTerminal,
  onOpenPalette,
}: OverviewViewProps) {
  const { projects } = useWorkspaceCatalog();

  return (
    <div className="mx-auto w-full max-w-[1060px] space-y-5 px-4 py-5 sm:px-7 sm:py-6">
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <IdentityHeader
          lang={lang}
          onSelectSkill={onSelectSkill}
          onOpenContact={() => onOpenFile('contact.sh')}
          onDownloadCv={onDownloadCv}
        />
        <WorkspacePulseCard
          lang={lang}
          projects={projects}
          onRunInTerminal={onRunInTerminal}
          onOpenPalette={onOpenPalette}
        />
      </section>

      <FeaturedProjectsGrid
        lang={lang}
        projects={projects}
        onOpenFile={onOpenFile}
      />

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <CareerStrip lang={lang} onOpenFile={onOpenFile} />
        <RecommendationSpotlight lang={lang} onOpenFile={onOpenFile} />
      </section>
    </div>
  );
}
