import type { FileId, WorkspaceFileMeta } from '@/types/workspace';
import { buildActionPaletteItems } from './buildActionItems';
import { buildFilePaletteItems } from './buildFileItems';
import { buildSkillPaletteItems } from './buildSkillItems';
import type { BuildActionItemsParams, PaletteItem } from './types';

interface BuildPaletteItemsParams extends BuildActionItemsParams {
  files: readonly WorkspaceFileMeta[];
  onSelectFile: (fileId: FileId) => void;
  onSelectSkill: (skill: string) => void;
}

export function buildPaletteItems(params: BuildPaletteItemsParams): PaletteItem[] {
  return [
    ...buildFilePaletteItems(params.lang, params.files, params.onSelectFile, params.closeDialog),
    ...buildActionPaletteItems(params),
    ...buildSkillPaletteItems(params.lang, params.onSelectSkill, params.closeDialog),
  ];
}
