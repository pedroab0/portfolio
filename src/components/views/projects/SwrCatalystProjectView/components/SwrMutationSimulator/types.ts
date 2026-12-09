import type { Lang } from '@/data/workspace';

export interface SwrMutationSimulatorProps {
  lang: Lang;
}

export interface TimelineEvent {
  id: string;
  hook: string;
  outcome: 'pending' | 'revalidated' | 'rolled-back';
  detail: string;
}
