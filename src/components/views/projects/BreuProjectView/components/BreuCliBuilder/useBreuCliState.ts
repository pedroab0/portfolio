'use client';

import { useMemo, useState } from 'react';
import {
  BREU_CLI_AI_TOOLS,
  BREU_CLI_TOOL_ORDER,
  buildBreuCliCommand,
  canUseBreuLocalScope,
  canUseBreuSymlink,
  type BreuCliFlags,
  type BreuCliToolId,
} from '@/lib/breuCli';

const INITIAL_SELECTED_TOOLS: readonly BreuCliToolId[] = ['vscode', 't3code', 'claude'];
const INITIAL_FLAGS: BreuCliFlags = {
  runner: 'npx',
  scope: 'global',
  symlink: false,
  dryRun: false,
  listOnly: false,
};

export function useBreuCliState() {
  const [selectedTools, setSelectedTools] = useState<readonly BreuCliToolId[]>(INITIAL_SELECTED_TOOLS);
  const [detectedOnly, setDetectedOnly] = useState(false);
  const [flags, setFlags] = useState<BreuCliFlags>(INITIAL_FLAGS);

  function updateFlags(patch: Partial<BreuCliFlags>) {
    setFlags((curr) => ({ ...curr, ...patch }));
  }

  function clearModes() {
    setDetectedOnly(false);
    setFlags((curr) => (curr.listOnly ? { ...curr, listOnly: false } : curr));
  }

  function toggleTool(id: BreuCliToolId) {
    clearModes();
    setSelectedTools((curr) =>
      curr.includes(id) ? curr.filter((item) => item !== id) : [...curr, id],
    );
  }

  function selectAll() {
    clearModes();
    setSelectedTools([...BREU_CLI_TOOL_ORDER]);
  }

  function selectDetected() {
    setFlags((curr) => (curr.listOnly ? { ...curr, listOnly: false } : curr));
    setDetectedOnly(true);
    setSelectedTools([...BREU_CLI_TOOL_ORDER]);
  }

  function selectAiTools() {
    clearModes();
    setSelectedTools([...BREU_CLI_AI_TOOLS]);
  }

  function selectInteractive() {
    clearModes();
    setSelectedTools([]);
  }

  const canUseLocalScope = canUseBreuLocalScope(selectedTools, flags.listOnly, detectedOnly);
  const canUseSymlink = canUseBreuSymlink(selectedTools, flags.listOnly, detectedOnly);

  const result = useMemo(
    () => buildBreuCliCommand({ selectedTools, detectedOnly, ...flags }),
    [selectedTools, detectedOnly, flags],
  );

  return {
    selectedTools,
    detectedOnly,
    flags,
    canUseLocalScope,
    canUseSymlink,
    result,
    updateFlags,
    toggleTool,
    selectAll,
    selectDetected,
    selectAiTools,
    selectInteractive,
  };
}
