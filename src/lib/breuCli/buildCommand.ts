import type { LocalizedText } from '../../types/workspace.ts';
import { BREU_CLI_TOOL_MAP, BREU_CLI_TOOL_ORDER, BREU_GLOBAL_INSTALL_CMD, BREU_NPX_CMD } from './tools.ts';
import type {
  BreuCliCommandResult,
  BreuCliMode,
  BreuCliOptions,
  BreuCliOutputEntry,
  BreuCliToolId,
} from './types.ts';

function normalizeSelection(selected: readonly BreuCliToolId[]): BreuCliToolId[] {
  const unique = new Set(selected);
  return BREU_CLI_TOOL_ORDER.filter((id) => unique.has(id));
}

function toLocalizedPath(value: string | LocalizedText): LocalizedText {
  return typeof value === 'string' ? { en: value, pt: value } : value;
}

function buildOutputs(tools: readonly BreuCliToolId[], scope: BreuCliOptions['scope']): BreuCliOutputEntry[] {
  return tools.map((id) => {
    const spec = BREU_CLI_TOOL_MAP[id];
    const resolved = scope === 'local' && spec.localOutputPath ? spec.localOutputPath : spec.outputPath;
    return { toolId: id, name: spec.name, path: toLocalizedPath(resolved), activation: spec.activation };
  });
}

/** Reports whether `--local` applies to the current selection/mode (OpenCode scope). */
export function canUseBreuLocalScope(
  selectedTools: readonly BreuCliToolId[],
  listOnly: boolean,
  detectedOnly = false,
): boolean {
  return listOnly || detectedOnly || selectedTools.length === 0 || selectedTools.includes('opencode');
}

/** Reports whether `--symlink` affects at least one targeted tool (VS Code installs via CLI). */
export function canUseBreuSymlink(
  selectedTools: readonly BreuCliToolId[],
  listOnly: boolean,
  detectedOnly = false,
): boolean {
  if (listOnly) return false;
  if (detectedOnly || selectedTools.length === 0) return true;
  return selectedTools.some((id) => BREU_CLI_TOOL_MAP[id].supportsSymlink);
}

/** Builds a single-tool install command for a target preset. */
export function buildBreuSingleToolCommand(toolId: BreuCliToolId): string {
  return `${BREU_NPX_CMD} --tool ${toolId}`;
}

/** Builds a valid @pedroab0/breu CLI command, resolved mode, and target outputs. */
export function buildBreuCliCommand(options: BreuCliOptions): BreuCliCommandResult {
  const base = options.runner === 'global' ? 'breu' : BREU_NPX_CMD;
  const globalInstallCommand = options.runner === 'global' ? BREU_GLOBAL_INSTALL_CMD : null;
  const detectedOnly = Boolean(options.detectedOnly);
  const ordered = normalizeSelection(options.selectedTools);
  const allowLocal = canUseBreuLocalScope(ordered, options.listOnly, detectedOnly);
  const effectiveScope = allowLocal ? options.scope : 'global';

  if (options.listOnly) {
    const parts = [base, '--list'];
    if (effectiveScope === 'local') parts.push('--local');
    return {
      command: parts.join(' '),
      mode: 'list',
      globalInstallCommand,
      outputs: buildOutputs(BREU_CLI_TOOL_ORDER, effectiveScope),
    };
  }

  const parts: string[] = [base];
  const allSelected = ordered.length === BREU_CLI_TOOL_ORDER.length;
  const noneSelected = !detectedOnly && ordered.length === 0;

  if (detectedOnly) {
    parts.push('--all');
  } else if (allSelected) {
    parts.push('--tools', 'all');
  } else if (ordered.length === 1) {
    parts.push('--tool', ordered[0]);
  } else if (ordered.length > 1) {
    parts.push('--tools', ordered.join(','));
  }

  const allowSymlink = canUseBreuSymlink(ordered, false, detectedOnly);
  const applySymlink = options.symlink && allowSymlink;

  if (effectiveScope === 'local') parts.push('--local');
  if (applySymlink) parts.push('--symlink');
  if (options.dryRun) parts.push('--dry-run');

  const targetTools = detectedOnly || noneSelected ? BREU_CLI_TOOL_ORDER : ordered;
  const includesNonSymlink = targetTools.some((id) => !BREU_CLI_TOOL_MAP[id].supportsSymlink);
  const mode: BreuCliMode = noneSelected
    ? 'interactive'
    : options.dryRun
      ? 'dry-run'
      : detectedOnly
        ? 'detected'
        : applySymlink
          ? includesNonSymlink
            ? 'symlink-mixed'
            : 'symlink'
          : 'copy';

  return {
    command: parts.join(' '),
    mode,
    globalInstallCommand,
    outputs: buildOutputs(targetTools, effectiveScope),
  };
}
