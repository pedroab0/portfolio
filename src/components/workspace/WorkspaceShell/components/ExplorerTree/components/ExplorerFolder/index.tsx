'use client';

import { ChevronDown, ChevronRight } from 'lucide-react';
import { ExplorerFileRow } from '../ExplorerFileRow';
import type { ExplorerFolderProps } from './types';

export function ExplorerFolder({
  label,
  expanded,
  files,
  activeFile,
  onToggle,
  onOpenFile,
}: ExplorerFolderProps) {
  return (
    <li className="pt-1">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className="ui-interactive flex w-full items-center gap-1.5 rounded-[var(--radius-control)] px-1.5 py-1 text-left text-ink-muted hover:bg-panel-hover hover:text-ink"
      >
        {expanded ? (
          <ChevronDown className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} aria-hidden="true" />
        ) : (
          <ChevronRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} aria-hidden="true" />
        )}
        <span>{label}</span>
      </button>

      {expanded && (
        <ul className="ml-2.5 mt-0.5 space-y-0.5 border-l border-hairline-subtle pl-2.5">
          {files.map((file) => (
            <li key={file.id}>
              <ExplorerFileRow
                fileId={file.id}
                label={file.name}
                isActive={activeFile === file.id}
                onOpenFile={onOpenFile}
              />
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
