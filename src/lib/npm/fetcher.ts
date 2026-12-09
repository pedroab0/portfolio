import { fetchJsonSafe } from '../http/fetch.ts';
import type { NpmPackageMeta } from './types.ts';

const NPM_FETCH_TIMEOUT_MS = 8000;
const NPM_REVALIDATE_SECONDS = 86400;

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function extractLicense(rawLicense: unknown): string | undefined {
  if (typeof rawLicense === 'string') {
    const trimmed = rawLicense.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  }
  if (isPlainRecord(rawLicense) && typeof rawLicense.type === 'string') {
    const trimmed = rawLicense.type.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  }
  return undefined;
}

/** Validates and normalizes an npm registry `/latest` manifest payload. */
export function parseNpmRegistryMeta(raw: unknown): NpmPackageMeta | null {
  if (!isPlainRecord(raw)) return null;
  if (typeof raw.version !== 'string') return null;

  const version = raw.version.trim();
  if (!version) return null;

  const dependencyCount = isPlainRecord(raw.dependencies) ? Object.keys(raw.dependencies).length : 0;
  const license = extractLicense(raw.license);

  return license ? { version, dependencyCount, license } : { version, dependencyCount };
}

/** Fetches latest version, dependency count, and license metadata from the npm registry. */
export async function fetchNpmPackageMeta(pkgName: string): Promise<NpmPackageMeta | null> {
  const trimmed = pkgName.trim();
  if (!trimmed) return null;
  const payload = await fetchJsonSafe<unknown>(
    `https://registry.npmjs.org/${encodeURIComponent(trimmed)}/latest`,
    {
      headers: { Accept: 'application/json' },
      timeoutMs: NPM_FETCH_TIMEOUT_MS,
      revalidateSeconds: NPM_REVALIDATE_SECONDS,
      tags: ['npm', 'projects'],
      context: 'npm',
      label: `Registry (${trimmed})`,
    }
  );
  return payload === null ? null : parseNpmRegistryMeta(payload);
}
