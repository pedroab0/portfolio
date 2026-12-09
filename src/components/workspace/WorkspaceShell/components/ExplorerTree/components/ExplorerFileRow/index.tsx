'use client';

import { FileIcon } from '@/components/ui/FileIcon';
import type { ExplorerFileRowProps } from './types';

export function ExplorerFileRow({
  fileId,
  label,
  isActive,
  onOpenFile,
}: ExplorerFileRowProps) {
  return (
    <button
      type="button"
      onClick={() => onOpenFile(fileId)}
      aria-current={isActive ? 'page' : undefined}
      className={`ui-interactive flex w-full items-center gap-2 rounded-[var(--radius-control)] px-2 py-1.5 text-left ${
        isActive
          ? 'bg-panel-active text-ink'
          : 'text-ink-secondary hover:bg-panel-hover hover:text-ink'
      }`}
    >
      <FileIcon fileId={fileId} />
      <span className="truncate">{label}</span>
    </button>
  );
}
