import type { FileId, LocalizedText } from '../../types/workspace.ts';

/** Verified link between a stack skill and a portfolio project or career entry. */
export interface StackReference {
  fileId: FileId;
  kind: 'project' | 'career';
  title: string;
  subtitle: LocalizedText;
}

/** Pre-indexed lookup facade for curated stack categories and project/career references. */
export interface StackIndex {
  getReferences(skill: string): StackReference[];
  getCategoryLabel(skill: string): LocalizedText | null;
}
