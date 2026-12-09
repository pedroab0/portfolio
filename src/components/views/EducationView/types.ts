import type { Lang } from '@/data/workspace';
import type { CredlyBadge } from '@/lib/credly';

export interface EducationViewProps {
  lang: Lang;
  credlyBadges: CredlyBadge[];
  credlySource: 'live' | 'fallback';
}
