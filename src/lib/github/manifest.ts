import type { PortfolioManifest, ProjectAccent } from '../../types/projects.ts';
import type { LocalizedText } from '../../types/workspace.ts';
import { sanitizeHttpsUrl as sanitizeSharedHttpsUrl } from '../http/url.ts';
import { VALID_PROJECT_ACCENTS } from './constants.ts';

const VALID_ACCENT_SET = new Set<string>(VALID_PROJECT_ACCENTS);
const SAFE_FILENAME_RE = /^[a-zA-Z0-9._-]+$/;
const SAFE_NPM_PACKAGE_RE = /^(?:@[a-z0-9._-]+\/)?[a-z0-9._-]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function sanitizeText(value: unknown, maxLen: number): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, maxLen) : undefined;
}

function sanitizeLocalized(value: unknown, maxLen: number): LocalizedText | undefined {
  if (!isRecord(value)) return undefined;
  const en = sanitizeText(value.en, maxLen);
  const pt = sanitizeText(value.pt, maxLen);
  return en && pt ? { en, pt } : undefined;
}

function sanitizeList(value: unknown, maxItems: number, maxLen: number): string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const items = value
    .map((item) => sanitizeText(item, maxLen))
    .filter((item): item is string => Boolean(item))
    .slice(0, maxItems);
  return items.length > 0 ? items : undefined;
}

/** Validates an `https:` URL for GitHub manifest/repo fields, logging under `[github]` on rejection. */
export function sanitizeHttpsUrl(value: unknown, field = 'url'): string | undefined {
  return sanitizeSharedHttpsUrl(value, 'github', field);
}

function sanitizeNpmPackage(value: unknown): string | undefined {
  const pkg = sanitizeText(value, 120);
  if (!pkg) return undefined;
  if (!SAFE_NPM_PACKAGE_RE.test(pkg) || pkg.includes('..')) {
    console.warn(`[github] Ignoring unsafe npmPackage: ${pkg}`);
    return undefined;
  }
  return pkg;
}

/** Parses and sanitizes an untrusted `.portfolio.json` payload into a safe `PortfolioManifest`. */
export function parsePortfolioManifest(raw: unknown): PortfolioManifest | null {
  if (!isRecord(raw)) return null;

  const manifest: PortfolioManifest = {};
  const assign = <K extends keyof PortfolioManifest>(key: K, val: PortfolioManifest[K]) => {
    if (val !== undefined) manifest[key] = val;
  };

  assign('title', sanitizeText(raw.title, 120));
  assign('npmPackage', sanitizeNpmPackage(raw.npmPackage));
  assign('npmStartDate', sanitizeText(raw.npmStartDate, 20));
  assign('snippet', sanitizeText(raw.snippet, 180));
  assign('summary', sanitizeLocalized(raw.summary, 400));
  assign('badge', sanitizeLocalized(raw.badge, 80));
  assign('stack', sanitizeList(raw.stack, 16, 48));
  assign('homepageUrl', sanitizeHttpsUrl(raw.homepageUrl, 'homepageUrl'));

  const fileName = sanitizeText(raw.fileName, 80);
  if (fileName && SAFE_FILENAME_RE.test(fileName) && !fileName.includes('..') && fileName !== '.') {
    manifest.fileName = fileName;
  } else if (raw.fileName !== undefined) {
    console.warn('[github] Ignoring invalid manifest fileName');
  }

  if (isRecord(raw.highlights)) {
    const en = sanitizeList(raw.highlights.en, 8, 200);
    const pt = sanitizeList(raw.highlights.pt, 8, 200);
    if (en && pt) manifest.highlights = { en, pt };
  }

  const order = raw.featuredOrder;
  if (typeof order === 'number' && Number.isFinite(order) && order >= 0 && order <= 10000) {
    manifest.featuredOrder = Math.trunc(order);
  }

  if (raw.accent !== undefined) {
    if (typeof raw.accent === 'string' && VALID_ACCENT_SET.has(raw.accent)) {
      manifest.accent = raw.accent as ProjectAccent;
    } else {
      console.warn(`[github] Ignoring invalid manifest accent: ${String(raw.accent)}`);
    }
  }

  return manifest;
}
