import type { Lang } from '@/data/workspace';
import type { TimelineEvent } from '../../types';

export interface MutationTimelinePanelProps {
  lang: Lang;
  isMutating: boolean;
  timeline: TimelineEvent[];
}
