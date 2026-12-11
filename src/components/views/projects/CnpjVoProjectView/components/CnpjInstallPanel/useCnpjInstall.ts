import { useMemo, useState } from 'react';
import {
  DEFAULT_INSTALL_DIR,
  buildFilePaths,
  buildInstallCommand,
  buildNpxCommand,
  getAutoDependencies,
  getRequiredNpmPackages,
  renderFileTree,
  type CnpjModuleId,
  type PackageManager,
} from '@/lib/cnpjInstall';
import type { InstallMode } from './types';

export function useCnpjInstall() {
  const [mode, setMode] = useState<InstallMode>('npm');
  const [manager, setManager] = useState<PackageManager>('npm');
  const [selected, setSelected] = useState<CnpjModuleId[]>(['core']);
  const [dir, setDir] = useState('');
  const [dryRun, setDryRun] = useState(false);

  const derived = useMemo(() => {
    const targetDir = dir.trim() || DEFAULT_INSTALL_DIR;
    const zodPackages = getRequiredNpmPackages(selected);
    return {
      autoDeps: getAutoDependencies(selected),
      npxCommand: buildNpxCommand(selected, { dir, dryRun }),
      npmCommand: buildInstallCommand(manager, ['cnpj-vo']),
      zodCommand: zodPackages.length ? buildInstallCommand(manager, zodPackages) : '',
      tree: renderFileTree(targetDir, buildFilePaths(selected)),
      hasSelection: selected.length > 0,
    };
  }, [selected, dir, dryRun, manager]);

  function toggleModule(id: CnpjModuleId) {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  }

  return { mode, setMode, manager, setManager, selected, toggleModule, dir, setDir, dryRun, setDryRun, ...derived };
}
