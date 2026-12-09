import type { DynamicProject } from '../../types/projects.ts';
import type { FileId, Lang, WorkspaceFileMeta } from '../../types/workspace.ts';

/** Visual line variants rendered inside the integrated Breu terminal. */
export type TerminalLineKind = 'welcome' | 'prompt' | 'output' | 'muted' | 'accent' | 'error' | 'neofetch';

/** Single immutable entry in the terminal scrollback buffer. */
export interface TerminalLine {
  id: string;
  kind: TerminalLineKind;
  text: string;
}

/** Non-sensitive server-side data source telemetry exposed to the `status` command. */
export interface TerminalCatalogStatus {
  credlySource: 'live' | 'fallback';
  breuSource: 'live' | 'fallback';
  skillsCount: number;
}

/** Side-effect callbacks and live catalog data exposed to terminal commands. */
export interface TerminalContext {
  lang: Lang;
  files: readonly WorkspaceFileMeta[];
  projects: readonly DynamicProject[];
  catalogStatus?: TerminalCatalogStatus;
  openFile: (fileId: FileId) => void;
  setLang: (lang: Lang) => void;
  downloadCv: () => void;
  clear: () => void;
  closeTerminal: () => void;
}

/** Result returned by executing a raw terminal input string. */
export interface TerminalExecutionResult {
  lines: Array<Omit<TerminalLine, 'id'>>;
  shouldClear?: boolean;
  openFile?: FileId;
  silent?: boolean;
  cue?: 'terminal' | 'success' | 'tab';
}
