'use client';

import { useRef } from 'react';
import { CommandPalette } from '@/components/modals/CommandPalette';
import { UI_COPY } from '@/data/workspace';
import { useGlassSpotlight } from '@/hooks/useGlassSpotlight';
import { WorkspaceCatalogContext } from '@/hooks/useWorkspaceCatalog';
import { useWorkspaceShellState } from '@/hooks/useWorkspaceShellState';
import {
  ExplorerSidebar,
  ExplorerTree,
  MobileNavigation,
  StatusBar,
  TitleBar,
  WorkspaceEditorArea,
  WorkspaceToast,
} from './components';
import type { WorkspaceShellProps } from './types';

export function WorkspaceShell({ catalog }: WorkspaceShellProps) {
  const shellRef = useRef<HTMLDivElement>(null);
  const s = useWorkspaceShellState(catalog.files);
  const t = UI_COPY[s.lang];
  useGlassSpotlight(shellRef);

  const explorerNode = (
    <ExplorerTree
      lang={s.lang}
      activeFile={s.activeFile}
      projectsExpanded={s.projectsExpanded}
      careerExpanded={s.careerExpanded}
      onToggleProjects={s.toggleProjects}
      onToggleCareer={s.toggleCareer}
      onOpenFile={s.handleOpenFile}
    />
  );

  return (
    <WorkspaceCatalogContext.Provider value={catalog}>
      <div
        ref={shellRef}
        className="breu-backdrop-grid relative flex min-h-dvh flex-col bg-canvas text-ink md:h-dvh md:overflow-hidden md:p-3 lg:p-4"
      >
        <a
          href="#workspace-main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-control)] focus:bg-ink focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-ink-inverse"
        >
          {t.skipToWorkspace}
        </a>
        <div aria-hidden="true" className="breu-refract-rail-top pointer-events-none fixed inset-x-0 top-0 hidden h-px md:block" />

        <div className="glass-frame mx-auto flex w-full max-w-[1440px] flex-1 flex-col md:min-h-0 md:overflow-hidden md:rounded-[var(--radius-window)]">
          <TitleBar
            lang={s.lang} sidebarOpen={s.sidebarOpen} mobileDrawerOpen={s.mobileDrawerOpen}
            onToggleSidebar={s.toggleSidebar} onOpenMobileDrawer={s.openMobileDrawer}
            onOpenPalette={s.openPalette} onSelectLang={s.setLang} onDownloadCv={s.handleDownloadCv}
          />

          <div className="flex min-h-0 flex-1">
            {s.sidebarOpen && (
              <ExplorerSidebar lang={s.lang} fileCount={catalog.files.length}>
                {explorerNode}
              </ExplorerSidebar>
            )}
            <WorkspaceEditorArea
              lang={s.lang} openTabs={s.openTabs} activeFile={s.activeFile}
              focusedSkill={s.focusedSkill} terminalOpen={s.terminalOpen} pendingCommand={s.pendingCommand}
              onSelectTab={s.setActiveFile} onCloseTab={s.closeTab} onSelectSkill={s.setFocusedSkill}
              onOpenSkill={s.handleOpenSkill} onOpenFile={s.handleOpenFile} onSelectLang={s.setLang}
              onDownloadCv={s.handleDownloadCv} onOpenPalette={s.openPalette}
              onRunInTerminal={s.runInTerminal} onConsumePendingCommand={s.consumePendingCommand}
              onCloseTerminal={s.closeTerminal} onPlayCue={s.playCue}
            />
          </div>

          <StatusBar
            lang={s.lang} activeMeta={s.activeMeta} terminalOpen={s.terminalOpen}
            soundEnabled={s.soundEnabled} onToggleTerminal={s.toggleTerminal}
            onRunInTerminal={s.runInTerminal} onToggleSound={s.toggleSound}
            onToggleLang={s.toggleLang} onDownloadCv={s.handleDownloadCv}
          />
        </div>

        <MobileNavigation
          lang={s.lang} activeSection={s.mobileSection} drawerOpen={s.mobileDrawerOpen}
          onCloseDrawer={s.closeMobileDrawer} onOpenFile={s.handleOpenFile} explorerTree={explorerNode}
        />
        <WorkspaceToast message={s.toast} />
        <CommandPalette
          open={s.paletteOpen} onClose={s.closePalette} lang={s.lang} soundEnabled={s.soundEnabled}
          onSelectFile={s.handleOpenFile} onSelectSkill={s.handleOpenSkill} onToggleLang={s.toggleLang}
          onToggleSidebar={s.toggleSidebar} onToggleTerminal={s.toggleTerminal}
          onRunInTerminal={s.runInTerminal} onToggleSound={s.toggleSound}
          onDownloadCv={s.handleDownloadCv} onNotify={s.showToast}
        />
      </div>
    </WorkspaceCatalogContext.Provider>
  );
}
