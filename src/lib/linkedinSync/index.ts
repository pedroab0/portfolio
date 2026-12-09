export { parseCsv, parseLinkedInExport } from './csvParser.ts';
export { computeLinkedInDiff } from './diff.ts';
export {
  filterPositionsByPrivacy,
  isExcludedCompany,
  scrubPrivateContacts,
} from './privacy.ts';
export { buildCareerFileSource, writeNewCareerFiles } from './scaffolder.ts';
export { DEFAULT_LINKEDIN_SYNC_CONFIG } from './types.ts';
export type {
  ExistingPortfolioSnapshot,
  LinkedInCertificationRow,
  LinkedInPositionRow,
  LinkedInRecommendationRow,
  LinkedInSyncConfig,
  LinkedInSyncReport,
  ParsedLinkedInExport,
  RedactedPositionEntry,
  ScaffoldedCareerFile,
} from './types.ts';
