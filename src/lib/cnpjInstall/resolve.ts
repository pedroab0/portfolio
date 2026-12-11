import {
  DEFAULT_INSTALL_DIR,
  GENERATED_INDEX_FILE,
  INSTALL_MODULES,
  MODULE_ORDER,
} from './modules.ts';
import type { CnpjModuleId, NpxCommandOptions, PackageManager } from './types.ts';

function byCanonicalOrder(ids: Iterable<CnpjModuleId>): CnpjModuleId[] {
  const set = new Set(ids);
  return MODULE_ORDER.filter((id) => set.has(id));
}

/** Expands a selection with its transitive dependencies, in canonical install order. */
export function resolveModules(selected: readonly CnpjModuleId[]): CnpjModuleId[] {
  const resolved = new Set<CnpjModuleId>();
  const visit = (id: CnpjModuleId) => {
    if (resolved.has(id)) return;
    resolved.add(id);
    INSTALL_MODULES[id].requires.forEach(visit);
  };
  selected.forEach(visit);
  return byCanonicalOrder(resolved);
}

/** Modules pulled in only as dependencies (not explicitly selected). */
export function getAutoDependencies(selected: readonly CnpjModuleId[]): CnpjModuleId[] {
  const explicit = new Set(selected);
  return resolveModules(selected).filter((id) => !explicit.has(id));
}

/** Builds `npx cnpj-vo add ...` for the explicit selection; empty string when nothing is selected. */
export function buildNpxCommand(
  selected: readonly CnpjModuleId[],
  { dir, dryRun }: NpxCommandOptions = {}
): string {
  const modules = byCanonicalOrder(selected);
  if (modules.length === 0) return '';
  const parts = ['npx cnpj-vo add', ...modules];
  const cleanDir = dir?.trim();
  if (cleanDir && cleanDir !== DEFAULT_INSTALL_DIR) parts.push('--dir', cleanDir);
  if (dryRun) parts.push('--dry-run');
  return parts.join(' ');
}

const INSTALL_VERBS: Record<PackageManager, string> = {
  npm: 'npm install',
  pnpm: 'pnpm add',
  yarn: 'yarn add',
  bun: 'bun add',
};

/** Command that installs one or more npm packages with the given package manager. */
export function buildInstallCommand(manager: PackageManager, packages: readonly string[]): string {
  return [INSTALL_VERBS[manager], ...packages].join(' ');
}

/** npm packages (such as `zod`) required by the resolved modules. */
export function getRequiredNpmPackages(selected: readonly CnpjModuleId[]): string[] {
  return [...new Set(resolveModules(selected).flatMap((id) => INSTALL_MODULES[id].npm))];
}

/** Sorted file paths (relative to the destination) written for the selection, barrel included. */
export function buildFilePaths(selected: readonly CnpjModuleId[]): string[] {
  const resolved = resolveModules(selected);
  if (resolved.length === 0) return [];
  const files = resolved.flatMap((id) => INSTALL_MODULES[id].files);
  return [GENERATED_INDEX_FILE, ...files].sort();
}
