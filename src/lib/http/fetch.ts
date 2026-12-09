/** Options controlling timeout, ISR caching tags, and warning logs for safe HTTP helpers. */
export interface SafeFetchOptions {
  headers?: Record<string, string>;
  timeoutMs: number;
  revalidateSeconds: number;
  tags: readonly string[];
  context: string;
  label: string;
  ignore404?: boolean;
}

/** Fetches JSON with timeout, Next.js ISR tags, and non-throwing warning fallback. */
export async function fetchJsonSafe<T>(url: string, options: SafeFetchOptions): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers: options.headers,
      signal: AbortSignal.timeout(options.timeoutMs),
      next: { revalidate: options.revalidateSeconds, tags: [...options.tags] },
    });
    if (options.ignore404 && res.status === 404) return null;
    if (!res.ok) {
      console.warn(`[${options.context}] ${options.label} returned ${res.status}`);
      return null;
    }
    return (await res.json()) as T;
  } catch (err) {
    console.warn(`[${options.context}] ${options.label} failed:`, err);
    return null;
  }
}

/** Fetches plain text with timeout, Next.js ISR tags, and non-throwing warning fallback. */
export async function fetchTextSafe(url: string, options: SafeFetchOptions): Promise<string | null> {
  try {
    const res = await fetch(url, {
      headers: options.headers,
      signal: AbortSignal.timeout(options.timeoutMs),
      next: { revalidate: options.revalidateSeconds, tags: [...options.tags] },
    });
    if (options.ignore404 && res.status === 404) return null;
    if (!res.ok) {
      console.warn(`[${options.context}] ${options.label} returned ${res.status}`);
      return null;
    }
    return await res.text();
  } catch (err) {
    console.warn(`[${options.context}] ${options.label} failed:`, err);
    return null;
  }
}
