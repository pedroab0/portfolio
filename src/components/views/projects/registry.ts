'use client';

import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';
import type { DynamicProject } from '@/types/projects';
import type { Lang } from '@/types/workspace';

export interface CustomProjectViewProps {
  lang: Lang;
  project: DynamicProject;
  onSelectSkill?: (skill: string) => void;
}

const BreuProjectView = dynamic<CustomProjectViewProps>(() =>
  import('./BreuProjectView').then((m) => m.BreuProjectView)
);
const SwrCatalystProjectView = dynamic<CustomProjectViewProps>(() =>
  import('./SwrCatalystProjectView').then((m) => m.SwrCatalystProjectView)
);
const AgentSkillsProjectView = dynamic<CustomProjectViewProps>(() =>
  import('./AgentSkillsProjectView').then((m) => m.AgentSkillsProjectView)
);
const CnpjVoProjectView = dynamic<CustomProjectViewProps>(() =>
  import('./CnpjVoProjectView').then((m) => m.CnpjVoProjectView)
);

export const PROJECT_VIEW_REGISTRY: Record<string, ComponentType<CustomProjectViewProps>> = {
  'projects/breu.theme': BreuProjectView,
  'projects/swr-catalyst.ts': SwrCatalystProjectView,
  'projects/agent-skills.md': AgentSkillsProjectView,
  'projects/cnpj-vo.ts': CnpjVoProjectView,
};
