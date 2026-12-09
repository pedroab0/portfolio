'use client';

import dynamic from 'next/dynamic';
import { OverviewView } from '@/components/views/OverviewView';
import { PROJECT_VIEW_REGISTRY } from '@/components/views/projects/registry';
import { useWorkspaceCatalog } from '@/hooks/useWorkspaceCatalog';
import type { CareerFileId } from '@/types/workspace';
import { EmptyWorkspace } from '../EmptyWorkspace';
import type { WorkspaceViewRendererProps } from './types';

const GenericProjectView = dynamic(() =>
  import('@/components/views/projects/GenericProjectView').then((m) => m.GenericProjectView)
);
const CareerView = dynamic(() =>
  import('@/components/views/CareerView').then((m) => m.CareerView)
);
const EducationView = dynamic(() =>
  import('@/components/views/EducationView').then((m) => m.EducationView)
);
const RecommendationsView = dynamic(() =>
  import('@/components/views/RecommendationsView').then((m) => m.RecommendationsView)
);
const StackView = dynamic(() =>
  import('@/components/views/StackView').then((m) => m.StackView)
);
const ContactView = dynamic(() =>
  import('@/components/views/ContactView').then((m) => m.ContactView)
);

export function WorkspaceViewRenderer(props: WorkspaceViewRendererProps) {
  const { activeFile, lang, focusedSkill, onSelectSkill, onOpenSkill, onOpenFile, onDownloadCv, onOpenPalette, onRunInTerminal, onPlayCue } = props;
  const catalog = useWorkspaceCatalog();

  if (activeFile?.startsWith('projects/')) {
    const project = catalog.projects.find((item) => item.fileId === activeFile);
    if (project) {
      const CustomView = PROJECT_VIEW_REGISTRY[activeFile];
      return CustomView ? (
        <CustomView lang={lang} project={project} onSelectSkill={onOpenSkill} />
      ) : (
        <GenericProjectView lang={lang} project={project} onSelectSkill={onOpenSkill} />
      );
    }
  }

  if (activeFile?.startsWith('career/')) {
    return <CareerView activeId={activeFile as CareerFileId} lang={lang} onOpenFile={onOpenFile} />;
  }

  switch (activeFile) {
    case 'overview.md':
      return (
        <OverviewView
          lang={lang}
          onOpenFile={onOpenFile}
          onSelectSkill={onOpenSkill}
          onDownloadCv={onDownloadCv}
          onRunInTerminal={onRunInTerminal}
          onOpenPalette={onOpenPalette}
        />
      );
    case 'education.md':
      return (
        <EducationView
          lang={lang}
          credlyBadges={catalog.credlyBadges}
          credlySource={catalog.credlySource}
        />
      );
    case 'recommendations.md':
      return <RecommendationsView lang={lang} />;
    case 'stack.json':
      return (
        <StackView
          lang={lang}
          focusedSkill={focusedSkill}
          onSelectSkill={onSelectSkill}
          onOpenFile={onOpenFile}
        />
      );
    case 'contact.sh':
      return <ContactView lang={lang} onDownloadCv={onDownloadCv} onPlayCue={onPlayCue} />;
    default:
      return (
        <EmptyWorkspace
          lang={lang}
          onOpenOverview={() => onOpenFile('overview.md')}
          onOpenPalette={onOpenPalette}
        />
      );
  }
}
