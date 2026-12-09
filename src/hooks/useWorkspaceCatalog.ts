'use client';

import { createContext, useContext } from 'react';
import type { WorkspaceCatalog } from '@/types/projects';

/** React context providing the server-assembled `WorkspaceCatalog` to client views. */
export const WorkspaceCatalogContext = createContext<WorkspaceCatalog | null>(null);

/** Reads the server-assembled workspace catalog from context inside `WorkspaceShell`. */
export function useWorkspaceCatalog(): WorkspaceCatalog {
  const catalog = useContext(WorkspaceCatalogContext);
  if (!catalog) {
    throw new Error('useWorkspaceCatalog must be used within WorkspaceCatalogContext.Provider');
  }
  return catalog;
}
