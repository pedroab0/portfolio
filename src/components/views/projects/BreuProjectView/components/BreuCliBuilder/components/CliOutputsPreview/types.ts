import type { Lang } from '@/data/workspace';
import type { BreuCliCommandResult } from '@/lib/breuCli';

export interface CliOutputsPreviewProps {
  lang: Lang;
  result: BreuCliCommandResult;
}
