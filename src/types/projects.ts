import type { AgentSkillSpec } from '../data/projects/types.ts';
import type { CredlyBadge } from '../lib/credly/types.ts';
import type { PackageDownloadStats } from '../lib/downloads/types.ts';
import type { Lang, LocalizedText, ProjectFileId, WorkspaceFileMeta } from './workspace.ts';

export type ProjectAccent =
  | 'purple'
  | 'green'
  | 'pink'
  | 'orange'
  | 'cyan'
  | 'blue'
  | 'yellow';

export interface PortfolioManifest {
  title?: string;
  summary?: LocalizedText;
  accent?: ProjectAccent;
  fileName?: string;
  npmPackage?: string;
  npmStartDate?: string;
  snippet?: string;
  highlights?: Record<Lang, string[]>;
  stack?: string[];
  featuredOrder?: number;
  badge?: LocalizedText;
  homepageUrl?: string;
}

export interface ProjectLiveMeta {
  stars: number | null;
  latestRelease: string | null;
  npmVersion: string | null;
  dependencyCount: number | null;
  primaryLanguage: string | null;
  topics: string[];
  pushedAt: string | null;
  license: string | null;
  readmeExcerpt?: LocalizedText;
  highlights?: Record<Lang, string[]>;
  downloads?: PackageDownloadStats;
  source: 'live' | 'partial' | 'fallback';
}

export interface DynamicProject {
  slug: string;
  fileId: ProjectFileId;
  title: string;
  language: string;
  tag: LocalizedText;
  summary: LocalizedText;
  accent: ProjectAccent;
  interactiveBadge: LocalizedText;
  snippet: string;
  stack: string[];
  repoUrl: string;
  homepageUrl?: string;
  npmPackage?: string;
  npmStartDate?: string;
  hasCustomView: boolean;
  order: number;
  live: ProjectLiveMeta;
}

export type BreuCliToolId =
  | 'vscode'
  | 'warp'
  | 'zsh'
  | 'gemini'
  | 'opencode'
  | 't3code'
  | 'claude';

export interface LiveBreuMeta {
  ruleCount: number;
  toolCount: number;
  source: 'live' | 'fallback';
}

export interface WorkspaceCatalog {
  files: WorkspaceFileMeta[];
  projects: DynamicProject[];
  credlyBadges: CredlyBadge[];
  credlySource: 'live' | 'fallback';
  skillsCatalog: AgentSkillSpec[];
  breuMeta: LiveBreuMeta;
}
