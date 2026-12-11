import type { PackageManager } from '@/lib/cnpjInstall';
import type { Lang } from '@/types/workspace';

export interface NpmInstallProps {
  lang: Lang;
  manager: PackageManager;
  command: string;
  onManagerChange: (manager: PackageManager) => void;
}
