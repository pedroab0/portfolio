import type { Lang } from '@/data/workspace';
import type { PackageDownloadStats } from '@/lib/downloads';
import type { ProjectAccent } from '@/types/projects';

export interface DownloadCounterProps {
  stats: PackageDownloadStats;
  lang: Lang;
  accent?: ProjectAccent;
  registryLabel?: string;
}
