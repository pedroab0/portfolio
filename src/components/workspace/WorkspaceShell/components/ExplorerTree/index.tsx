'use client';

import { useMemo } from 'react';
import { FolderOpen } from 'lucide-react';
import { useWorkspaceCatalog } from '@/hooks/useWorkspaceCatalog';
import { ExplorerFileRow, ExplorerFolder } from './components';
import type { ExplorerTreeProps } from './types';

export function ExplorerTree({
  lang,
  activeFile,
  projectsExpanded,
  careerExpanded,
  onToggleProjects,
  onToggleCareer,
  onOpenFile,
}: ExplorerTreeProps) {
  const { files } = useWorkspaceCatalog();

  const { projectFiles, careerFiles, trailingRootFiles } = useMemo(
    () => ({
      projectFiles: files.filter((f) => f.folder === 'projects'),
      careerFiles: files.filter((f) => f.folder === 'career'),
      trailingRootFiles: files.filter((f) => f.folder === 'root' && f.id !== 'overview.md'),
    }),
    [files]
  );

  return (
    <nav
      aria-label={lang === 'en' ? 'Workspace files' : 'Arquivos do workspace'}
      className="chrome-noselect flex-1 overflow-y-auto px-2 py-2 font-mono text-xs"
    >
      <div className="mb-1 flex items-center gap-1.5 px-2 py-1 text-ink-secondary">
        <FolderOpen className="h-3.5 w-3.5 text-syn-cyan" strokeWidth={1.65} aria-hidden="true" />
        <span className="font-medium text-ink">pedroab0/</span>
      </div>

      <ul className="space-y-0.5 pl-2">
        <li>
          <ExplorerFileRow
            fileId="overview.md"
            label="overview.md"
            isActive={activeFile === 'overview.md'}
            onOpenFile={onOpenFile}
          />
        </li>

        <ExplorerFolder
          label="projects/"
          expanded={projectsExpanded}
          files={projectFiles}
          activeFile={activeFile}
          onToggle={onToggleProjects}
          onOpenFile={onOpenFile}
        />

        <ExplorerFolder
          label="career/"
          expanded={careerExpanded}
          files={careerFiles}
          activeFile={activeFile}
          onToggle={onToggleCareer}
          onOpenFile={onOpenFile}
        />

        {trailingRootFiles.map((file, idx) => (
          <li key={file.id} className={idx === 0 ? 'pt-1' : undefined}>
            <ExplorerFileRow
              fileId={file.id}
              label={file.name}
              isActive={activeFile === file.id}
              onOpenFile={onOpenFile}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}
