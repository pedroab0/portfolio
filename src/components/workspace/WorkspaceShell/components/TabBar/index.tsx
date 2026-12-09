'use client';

import { useMemo, type KeyboardEvent } from 'react';
import { X } from 'lucide-react';
import { FileIcon } from '@/components/ui/FileIcon';
import { UI_COPY } from '@/data/workspace';
import { useWorkspaceCatalog } from '@/hooks/useWorkspaceCatalog';
import type { FileId, WorkspaceFileMeta } from '@/types/workspace';
import type { TabBarProps } from './types';

export function TabBar({
  lang,
  openTabs,
  activeFile,
  onSelectTab,
  onCloseTab,
}: TabBarProps) {
  const { files } = useWorkspaceCatalog();
  const fileMap = useMemo(
    () => new Map<FileId, WorkspaceFileMeta>(files.map((file) => [file.id, file])),
    [files]
  );
  const t = UI_COPY[lang];

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (openTabs.length <= 1) return;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (index + 1) % openTabs.length;
    else if (e.key === 'ArrowLeft') nextIdx = (index - 1 + openTabs.length) % openTabs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = openTabs.length - 1;
    if (nextIdx === null) return;
    e.preventDefault();
    onSelectTab(openTabs[nextIdx]);
  }

  return (
    <div
      role="tablist"
      aria-label={lang === 'en' ? 'Open workspace tabs' : 'Abas abertas no workspace'}
      className="glass-chrome chrome-noselect breu-scroll flex h-9 shrink-0 items-stretch overflow-x-auto border-b border-hairline"
    >
      {openTabs.map((tabId, index) => {
        const meta = fileMap.get(tabId);
        if (!meta) return null;
        const isActive = activeFile === tabId;

        return (
          <div
            key={tabId}
            className={`group relative flex shrink-0 items-center border-r border-hairline-subtle ${
              isActive
                ? 'bg-canvas text-ink'
                : 'bg-transparent text-ink-muted hover:bg-panel-hover hover:text-ink-secondary'
            }`}
          >
            {isActive && (
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-syn-cyan" />
            )}
            <button
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="workspace-main"
              tabIndex={isActive || (activeFile === null && index === 0) ? 0 : -1}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              onClick={() => onSelectTab(tabId)}
              className="flex h-full items-center gap-2 pl-3 pr-1.5 font-mono text-xs"
            >
              <FileIcon fileId={tabId} />
              <span>{meta.name}</span>
            </button>
            <button
              type="button"
              onClick={() => onCloseTab(tabId)}
              aria-label={`${t.closeTab} ${meta.name}`}
              className="ui-interactive mr-1 inline-flex h-6 w-6 items-center justify-center rounded text-ink-dim opacity-70 hover:bg-panel-active hover:text-ink group-hover:opacity-100"
            >
              <X className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
