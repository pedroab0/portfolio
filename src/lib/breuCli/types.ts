import type { BreuCliToolId } from '../../types/projects.ts';
import type { LocalizedText } from '../../types/workspace.ts';

export type { BreuCliToolId };

export type BreuCliRunner = 'npx' | 'global';

export type BreuCliScope = 'global' | 'local';

export type BreuCliMode =
  | 'list'
  | 'interactive'
  | 'detected'
  | 'dry-run'
  | 'symlink'
  | 'symlink-mixed'
  | 'copy';

export interface BreuCliFlags {
  runner: BreuCliRunner;
  scope: BreuCliScope;
  symlink: boolean;
  dryRun: boolean;
  listOnly: boolean;
}

export interface BreuCliToolSpec {
  id: BreuCliToolId;
  name: string;
  detectedLabel: string;
  outputPath: string | LocalizedText;
  localOutputPath?: string;
  activation: LocalizedText;
  supportsSymlink: boolean;
  isNew?: boolean;
}

export interface BreuCliOptions extends BreuCliFlags {
  selectedTools: readonly BreuCliToolId[];
  detectedOnly?: boolean;
}

export interface BreuCliOutputEntry {
  toolId: BreuCliToolId;
  name: string;
  path: LocalizedText;
  activation: LocalizedText;
}

export interface BreuCliCommandResult {
  command: string;
  mode: BreuCliMode;
  globalInstallCommand: string | null;
  outputs: BreuCliOutputEntry[];
}
