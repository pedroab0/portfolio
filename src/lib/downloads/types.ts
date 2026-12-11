/** Per-registry download count entry used in multi-registry project breakdowns. */
export interface DownloadBreakdownItem {
  label: string;
  count: number;
}

/** Aggregated all-time download metrics for a single published project. */
export interface PackageDownloadStats {
  total: number;
  breakdown?: DownloadBreakdownItem[];
  source: 'live' | 'partial' | 'fallback';
}

/** Combined download statistics for all published portfolio packages. */
export interface ProjectDownloadStats {
  breu: PackageDownloadStats;
  swrCatalyst: PackageDownloadStats;
  skills: PackageDownloadStats;
  cnpjVo: PackageDownloadStats;
}

/** Inclusive UTC date range formatted as `YYYY-MM-DD` strings for npm API queries. */
export interface DateRange {
  start: string;
  end: string;
}
