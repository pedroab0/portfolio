'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { INITIAL_OPEN_TABS, type FileId, type Lang } from '@/data/workspace';
import { runViewTransition } from '@/lib/transitions';
import { isValidWorkspaceFileId, type WorkspaceFileMeta } from '@/lib/workspace';

/**
 * Manages workspace locale, open tabs, and Strict-Mode-safe bidirectional URL sync.
 *
 * @param files - Active workspace file catalog used to validate deep-linked `?file=` params.
 */
export function useWorkspaceNavigation(files: readonly WorkspaceFileMeta[]) {
  const [lang, setLang] = useState<Lang>('en');
  const [openTabs, setOpenTabs] = useState<FileId[]>(INITIAL_OPEN_TABS);
  const [activeFile, setActiveFile] = useState<FileId | null>('overview.md');
  const hydratedRef = useRef(false);
  const filesRef = useRef(files);
  const openTabsRef = useRef(openTabs);
  const activeFileRef = useRef(activeFile);

  filesRef.current = files;
  openTabsRef.current = openTabs;
  activeFileRef.current = activeFile;

  // Sync <html lang> and URL search params only after initial hydration has run
  useEffect(() => {
    if (!hydratedRef.current) return;
    document.documentElement.lang = lang;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      if (activeFile) url.searchParams.set('file', activeFile);
      else url.searchParams.delete('file');
      window.history.replaceState(null, '', url.toString());
    } catch {
      // Ignore replaceState failures in sandboxed origins
    }
  }, [lang, activeFile]);

  // Hydrate deep-linked URL state on mount before enabling write-back
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'pt' || paramLang === 'en') setLang(paramLang);

    const paramFile = params.get('file');
    if (paramFile && isValidWorkspaceFileId(paramFile, filesRef.current)) {
      setActiveFile(paramFile);
      setOpenTabs((prev) => (prev.includes(paramFile) ? prev : [...prev, paramFile]));
    }
    hydratedRef.current = true;
    return () => {
      hydratedRef.current = false;
    };
  }, []);

  const selectActiveFile = useCallback(
    (fileId: FileId | null) => runViewTransition(() => setActiveFile(fileId)),
    []
  );

  const openFile = useCallback((fileId: FileId) => {
    runViewTransition(() => {
      setOpenTabs((prev) => (prev.includes(fileId) ? prev : [...prev, fileId]));
      setActiveFile(fileId);
    });
  }, []);

  const closeTab = useCallback((fileId: FileId) => {
    const currentTabs = openTabsRef.current;
    const closedIdx = currentTabs.indexOf(fileId);
    if (closedIdx === -1) return;
    const next = currentTabs.filter((id) => id !== fileId);
    runViewTransition(() => {
      setOpenTabs(next);
      if (activeFileRef.current === fileId) {
        setActiveFile(next[Math.min(closedIdx, next.length - 1)] ?? null);
      }
    });
  }, []);

  const selectLang = useCallback(
    (nextLang: Lang) => runViewTransition(() => setLang(nextLang)),
    []
  );
  const toggleLang = useCallback(
    () => runViewTransition(() => setLang((prev) => (prev === 'en' ? 'pt' : 'en'))),
    []
  );

  return {
    lang, setLang: selectLang, toggleLang,
    openTabs, activeFile, setActiveFile: selectActiveFile, openFile, closeTab,
  };
}
