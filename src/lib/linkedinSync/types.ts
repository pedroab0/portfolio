/** Normalized row parsed from LinkedIn `Positions.csv`. */
export interface LinkedInPositionRow {
  companyName: string;
  title: string;
  description: string;
  location: string;
  startedOn: string;
  finishedOn: string;
}

/** Normalized row parsed from LinkedIn `Recommendations_Received.csv`. */
export interface LinkedInRecommendationRow {
  firstName: string;
  lastName: string;
  company: string;
  jobTitle: string;
  text: string;
  creationDate: string;
  status: string;
}

/** Normalized row parsed from LinkedIn `Certifications.csv`. */
export interface LinkedInCertificationRow {
  name: string;
  url: string;
  authority: string;
  startedOn: string;
  finishedOn: string;
  licenseNumber: string;
}

/** Structured tables extracted from a LinkedIn data export archive or directory. */
export interface ParsedLinkedInExport {
  positions: LinkedInPositionRow[];
  recommendations: LinkedInRecommendationRow[];
  certifications: LinkedInCertificationRow[];
  skills: string[];
}

/** Explicit period string override applied uniformly or per locale (`en` / `pt`). */
export type DateOverrideValue = string | { en: string; pt: string };

/** Privacy and date-override settings governing `pnpm sync:linkedin`. */
export interface LinkedInSyncConfig {
  excludeOpenEndedPositions: boolean;
  excludeCompanies: readonly string[];
  allowCompanies: readonly string[];
  dateOverrides?: Readonly<Record<string, DateOverrideValue>>;
}

/** Snapshot of already-published portfolio records used for deduplication. */
export interface ExistingPortfolioSnapshot {
  companies: readonly string[];
  recommendationAuthors: readonly string[];
  certificateNames: readonly string[];
  certificateUrls?: readonly string[];
  credlyNames?: readonly string[];
  stackItems: readonly string[];
}

/** Audit entry recording a LinkedIn position withheld by privacy rules. */
export interface RedactedPositionEntry {
  company: string;
  reason: string;
}

/** Dry-run and write-mode summary returned by `computeLinkedInDiff`. */
export interface LinkedInSyncReport {
  newPositions: LinkedInPositionRow[];
  redactedPositions: RedactedPositionEntry[];
  newRecommendations: LinkedInRecommendationRow[];
  newCertifications: LinkedInCertificationRow[];
  unmappedSkills: string[];
}

/** Generated `CareerEntry` module descriptor ready to write under `src/data/career/`. */
export interface ScaffoldedCareerFile {
  slug: string;
  fileName: string;
  content: string;
}

/** Safe defaults enforcing open-ended position redaction and known Kivid date override. */
export const DEFAULT_LINKEDIN_SYNC_CONFIG: LinkedInSyncConfig = {
  excludeOpenEndedPositions: true,
  excludeCompanies: [],
  allowCompanies: ['Kivid'],
  dateOverrides: {
    Kivid: { en: 'Mar 2024 – 2026', pt: 'Mar 2024 – 2026' },
  },
};
