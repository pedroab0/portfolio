const NUMBER_FORMATTERS = {
  en: new Intl.NumberFormat('en-US'),
  pt: new Intl.NumberFormat('pt-BR'),
} as const;

/** Formats an integer download count using locale-appropriate grouping separators. */
export function formatDownloadNumber(value: number, lang: 'en' | 'pt'): string {
  const safe = Number.isFinite(value) && value >= 0 ? value : 0;
  return NUMBER_FORMATTERS[lang].format(safe);
}

/** Formats a count into a compact number string (e.g. `'3.8k'`, `'1.0M'`). */
export function formatCompactNumber(value: number): string {
  const safe = Number.isFinite(value) && value >= 0 ? value : 0;
  if (safe >= 999_950) {
    return `${(safe / 1_000_000).toFixed(1)}M`;
  }
  if (safe >= 1000) {
    return `${(safe / 1000).toFixed(1)}k`;
  }
  return String(Math.round(safe));
}

/** Formats a download count into a compact monospace badge string (e.g. `'3.8k dl'`). */
export function formatCompactDownloads(value: number): string {
  return `${formatCompactNumber(value)} dl`;
}
