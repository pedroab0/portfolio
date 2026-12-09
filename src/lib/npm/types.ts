/** Parsed package metadata returned from the npm registry `/latest` manifest. */
export interface NpmPackageMeta {
  version: string;
  dependencyCount: number;
  license?: string;
}
