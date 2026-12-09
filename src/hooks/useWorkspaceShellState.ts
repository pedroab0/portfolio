'use client';

import { useCallback, useMemo, useState } from 'react';
import { CV_CONFIG, type FileId } from '@/data/workspace';
import type { MobileSection, WorkspaceFileMeta } from '@/types/workspace';
import { useGlobalShortcuts } from './useGlobalShortcuts';
import { useSoundEffects } from './useSoundEffects';
import { useTerminalDock } from './useTerminalDock';
import { useToast } from './useToast';
import { useWorkspaceNavigation } from './useWorkspaceNavigation';

function resolveMobileSection(activeFile: FileId | null): MobileSection {
  if (activeFile?.startsWith('projects/')) return 'projects';
  if (activeFile?.startsWith('career/')) return 'career';
  if (activeFile === 'contact.sh') return 'contact';
  return 'overview';
}

/**
 * Orchestrates interactive state for the Breu Glass OS IDE workspace shell.
 *
 * @param files - Active workspace file catalog used for navigation and status bar metadata.
 */
export function useWorkspaceShellState(files: readonly WorkspaceFileMeta[]) {
  const nav = useWorkspaceNavigation(files);
  const { openFile, lang, activeFile } = nav;
  const { message: toast, notify: showToast } = useToast();
  const { enabled: soundEnabled, toggleSound, playCue } = useSoundEffects();
  const terminal = useTerminalDock(playCue);

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [projectsExpanded, setProjectsExpanded] = useState(true);
  const [careerExpanded, setCareerExpanded] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [focusedSkill, setFocusedSkill] = useState<string | null>(null);

  const togglePalette = useCallback(() => { playCue('toggle'); setPaletteOpen((p) => !p); }, [playCue]);
  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const openMobileDrawer = useCallback(() => setMobileDrawerOpen(true), []);
  const closeMobileDrawer = useCallback(() => setMobileDrawerOpen(false), []);
  const toggleSidebar = useCallback(() => { playCue('toggle'); setSidebarOpen((p) => !p); }, [playCue]);
  const toggleProjects = useCallback(() => setProjectsExpanded((p) => !p), []);
  const toggleCareer = useCallback(() => setCareerExpanded((p) => !p), []);

  useGlobalShortcuts({
    onTogglePalette: togglePalette,
    onToggleSidebar: toggleSidebar,
    onToggleTerminal: terminal.toggleTerminal,
  });

  const handleOpenFile = useCallback(
    (fileId: FileId) => {
      playCue('tab');
      openFile(fileId);
      setMobileDrawerOpen(false);
    },
    [openFile, playCue]
  );

  const handleOpenSkill = useCallback(
    (skill: string) => { setFocusedSkill(skill); handleOpenFile('stack.json'); },
    [handleOpenFile]
  );

  const handleDownloadCv = useCallback(() => {
    const url = CV_CONFIG[lang];
    const filename = url.split('/').pop() || 'Pedro-Barbosa-CV.pdf';
    const anchor = Object.assign(document.createElement('a'), {
      href: url, download: filename, rel: 'noopener',
    });
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    playCue('success');
    showToast(lang === 'en' ? `Downloading ${filename}` : `Baixando ${filename}`);
  }, [lang, showToast, playCue]);

  const activeMeta = useMemo(
    () => files.find((f) => f.id === activeFile) ?? null,
    [files, activeFile]
  );

  return {
    ...nav,
    ...terminal,
    soundEnabled, toggleSound, playCue,
    toast, showToast,
    sidebarOpen, toggleSidebar,
    mobileDrawerOpen, openMobileDrawer, closeMobileDrawer,
    projectsExpanded, toggleProjects,
    careerExpanded, toggleCareer,
    paletteOpen, openPalette, closePalette,
    focusedSkill, setFocusedSkill,
    handleOpenFile, handleOpenSkill, handleDownloadCv,
    activeMeta, mobileSection: resolveMobileSection(activeFile),
  };
}
