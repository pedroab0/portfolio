import type { Lang } from '@/data/workspace';
import type { CredlyBadge } from '@/lib/credly';

export interface CredlyBadgeGridProps {
  lang: Lang;
  badges: CredlyBadge[];
}
