import type { Lang } from '@/data/workspace';
import type { BreuCliToolId } from '@/lib/breuCli';

export interface CliToolChecklistProps {
  lang: Lang;
  version: string | null;
  selectedTools: readonly BreuCliToolId[];
  detectedOnly: boolean;
  listOnly: boolean;
  onToggleTool: (id: BreuCliToolId) => void;
  onSelectAll: () => void;
  onSelectDetected: () => void;
  onSelectAiTools: () => void;
  onSelectInteractive: () => void;
}
