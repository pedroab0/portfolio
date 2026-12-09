/** Validates and returns a trimmed `https:` URL (max 300 chars), or `undefined` if unsafe. */
export function sanitizeHttpsUrl(value: unknown, context = 'http', field = 'url'): string | undefined {
  if (value === null || value === undefined) return undefined;
  if (typeof value !== 'string') {
    console.warn(`[${context}] Ignoring non-string ${field}`);
    return undefined;
  }
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  try {
    if (trimmed.length > 300 || new URL(trimmed).protocol !== 'https:') {
      console.warn(`[${context}] Ignoring unsafe ${field}: ${trimmed}`);
      return undefined;
    }
    return trimmed;
  } catch {
    console.warn(`[${context}] Ignoring malformed ${field}: ${trimmed}`);
    return undefined;
  }
}

/** Encodes a Git branch name segment-by-segment so slash branches (`release/v1`) resolve cleanly. */
export function encodeBranchPath(branch: string): string {
  return branch
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
}
