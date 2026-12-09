'use client';

import { MobileDock, MobileDrawer } from './components';
import type { MobileNavigationProps } from './types';

export function MobileNavigation({
  lang,
  activeSection,
  drawerOpen,
  onCloseDrawer,
  onOpenFile,
  explorerTree,
}: MobileNavigationProps) {
  return (
    <>
      <MobileDrawer
        lang={lang}
        open={drawerOpen}
        onClose={onCloseDrawer}
        explorerTree={explorerTree}
      />
      <MobileDock lang={lang} activeSection={activeSection} onOpenFile={onOpenFile} />
    </>
  );
}
