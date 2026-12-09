import type { Lang } from '@/types/workspace';
import type { TerminalLine } from '@/lib/terminal';

export interface TerminalOutputProps {
  lines: TerminalLine[];
  lang: Lang;
}
