import type { CnpjModuleId } from '@/lib/cnpjInstall';
import type { Lang } from '@/types/workspace';

export interface NpxBuilderProps {
  lang: Lang;
  selected: CnpjModuleId[];
  autoDeps: CnpjModuleId[];
  dir: string;
  dryRun: boolean;
  command: string;
  zodCommand: string;
  tree: string[];
  onToggleModule: (id: CnpjModuleId) => void;
  onDirChange: (value: string) => void;
  onDryRunChange: (value: boolean) => void;
}
