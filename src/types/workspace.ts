export type Lang = 'en' | 'pt';

export type LocalizedText = Record<Lang, string>;

export type MobileSection = 'overview' | 'projects' | 'career' | 'contact';

export type CoreFileId =
  | 'overview.md'
  | 'education.md'
  | 'recommendations.md'
  | 'stack.json'
  | 'contact.sh';

export type ProjectFileId = `projects/${string}`;

export type CareerFileId = `career/${string}`;

export type FileId = CoreFileId | ProjectFileId | CareerFileId;

export interface WorkspaceFileMeta {
  id: FileId;
  name: string;
  folder: 'root' | 'projects' | 'career';
  language: string;
  tag: LocalizedText;
  summary: LocalizedText;
}

export interface CareerMetric {
  value: LocalizedText;
  label: LocalizedText;
  tone: 'cyan' | 'green' | 'purple' | 'orange';
}

export interface CareerDeliverable {
  area: LocalizedText;
  title: LocalizedText;
  detail: LocalizedText;
}

export interface CareerEntry {
  id: CareerFileId;
  commitSha: string;
  productsShipped: number;
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  startDateIso: string;
  location: LocalizedText;
  badge: LocalizedText;
  summary: LocalizedText;
  metrics: CareerMetric[];
  deliverables: CareerDeliverable[];
  impact: LocalizedText;
  stack: string[];
}

export interface CourseCertificate {
  id: string;
  name: LocalizedText;
  authority: string;
  date: LocalizedText;
  url: string;
}

export interface RecommendationEntry {
  id: string;
  author: string;
  role: string;
  company: string;
  date: LocalizedText;
  relationship: LocalizedText;
  excerpt: LocalizedText;
  fullText: Record<Lang, string[]>;
}
