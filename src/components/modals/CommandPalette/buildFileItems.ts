import type { FileId, Lang, WorkspaceFileMeta } from '@/types/workspace';
import type { PaletteItem } from './types';

export function buildFilePaletteItems(
  lang: Lang,
  files: readonly WorkspaceFileMeta[],
  onSelectFile: (fileId: FileId) => void,
  closeDialog: () => void
): PaletteItem[] {
  return files.map((file) => ({
    id: `file:${file.id}`,
    group: 'files',
    title: file.id,
    subtitle: file.summary[lang],
    keywords: `${file.id} ${file.name} ${file.language} ${file.tag[lang]} ${file.summary[lang]}`,
    fileId: file.id,
    icon: 'file',
    run: () => {
      onSelectFile(file.id);
      closeDialog();
    },
  }));
}
