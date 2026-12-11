import type { FileId, LocalizedText } from '../../types/workspace.ts';

export interface QuickLaunchItem {
  fileId: FileId;
  title: string;
  meta: LocalizedText;
  accent: 'purple' | 'green' | 'pink' | 'orange';
  interactiveBadge: LocalizedText;
  snippet: string;
  desc: LocalizedText;
}

export type SwrSnippetTab = 'crud' | 'cache' | 'errors';

export interface SwrApiEntry {
  symbol: string;
  category: 'hook' | 'cache' | 'error';
  summary: LocalizedText;
}

export type SkillId =
  | 'figma-extractor'
  | 'figma-to-spec'
  | 'figma-node-builder'
  | 'figma-to-code'
  | 'generate-meta-repo';

export interface AgentSkillSpec {
  id: string;
  domain: 'sdd' | 'fast' | 'architecture';
  stepBadge: string;
  title: string;
  tagline: LocalizedText;
  problemSolved: LocalizedText;
  inputLabel: LocalizedText;
  outputLabel: LocalizedText;
  artifacts: string[];
}

export interface AgentRuntimeConfig {
  id: 'claude' | 'antigravity' | 'cursor' | 'kiro' | 'opencode' | 'codex';
  label: string;
  globalPath: string;
  localPath: string;
}

export interface CnpjBenchmarkRow {
  label: string;
  timeMs: string;
  ops: string;
  pct: number;
}

export interface CnpjSamplePreset {
  label: LocalizedText;
  value: string;
  tone: 'green' | 'cyan' | 'red';
}

export type CnpjSnippetTab = 'vo' | 'react' | 'utils' | 'zod';
