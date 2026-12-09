'use client';

import { useEffect, useRef } from 'react';
import { TabBar } from '../TabBar';
import { TerminalPanel } from '../TerminalPanel';
import { WorkspaceViewBoundary } from '../WorkspaceViewBoundary';
import { WorkspaceViewRenderer } from '../WorkspaceViewRenderer';
import type { WorkspaceEditorAreaProps } from './types';

export function WorkspaceEditorArea(p: WorkspaceEditorAreaProps) {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      window.scrollTo({ top: 0 });
    }
  }, [p.activeFile]);

  return (
    <div className="flex min-w-0 flex-1 flex-col bg-canvas">
      <TabBar
        lang={p.lang}
        openTabs={p.openTabs}
        activeFile={p.activeFile}
        onSelectTab={p.onSelectTab}
        onCloseTab={p.onCloseTab}
      />
      <main
        ref={mainRef}
        id="workspace-main"
        tabIndex={-1}
        className="breu-editor-stage breu-scroll flex-1 overflow-y-auto bg-canvas pb-24 md:pb-6"
      >
        <WorkspaceViewBoundary activeFile={p.activeFile} lang={p.lang}>
          <WorkspaceViewRenderer
            activeFile={p.activeFile}
            lang={p.lang}
            focusedSkill={p.focusedSkill}
            onSelectSkill={p.onSelectSkill}
            onOpenSkill={p.onOpenSkill}
            onOpenFile={p.onOpenFile}
            onDownloadCv={p.onDownloadCv}
            onOpenPalette={p.onOpenPalette}
            onRunInTerminal={p.onRunInTerminal}
            onPlayCue={p.onPlayCue}
          />
        </WorkspaceViewBoundary>
      </main>
      <TerminalPanel
        open={p.terminalOpen}
        lang={p.lang}
        pendingCommand={p.pendingCommand}
        onConsumePendingCommand={p.onConsumePendingCommand}
        onOpenFile={p.onOpenFile}
        onSelectLang={p.onSelectLang}
        onDownloadCv={p.onDownloadCv}
        onClose={p.onCloseTerminal}
        onPlayCue={p.onPlayCue}
      />
    </div>
  );
}
