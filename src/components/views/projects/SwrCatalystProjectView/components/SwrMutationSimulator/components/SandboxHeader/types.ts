import type { Lang } from '@/data/workspace';
import type { DemoNetworkMode } from '@/lib/swrDemo';

export interface SandboxHeaderProps {
  lang: Lang;
  mode: DemoNetworkMode;
  isMutating: boolean;
  onChangeMode: (mode: DemoNetworkMode) => void;
  onReset: () => void;
}
