import { BREU_SWATCHES, BREU_TOOL_TARGETS } from '../../data/breu.ts';
import type { LiveBreuMeta } from '../../types/projects.ts';
import type { BreuYamlSummary } from './types.ts';

const BREU_SYNC_TIMEOUT_MS = 8000;
const BREU_SYNC_REVALIDATE_SECONDS = 86400;
export const BREU_FALLBACK_RULE_COUNT = 279;
const BREU_RAW_CANDIDATES = [
  'https://raw.githubusercontent.com/pedroab0/breu/main/src/breu.yml',
  'https://raw.githubusercontent.com/pedroab0/breu/main/breu.yml',
  'https://raw.githubusercontent.com/pedroab0/breu/main/palette.yml',
] as const;

const HEX_COLOR_RE = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-fA-F])/g;
const YAML_ALIAS_VALUE_RE = /:\s*\*[\w-]+/;

/** Counts color rules and unique hex definitions in a Breu YAML theme file. */
export function parseBreuYamlSummary(yamlText: string): BreuYamlSummary | null {
  if (!yamlText.trim()) return null;

  const uniqueHexes = new Set<string>();
  let ruleCount = 0;

  for (const rawLine of yamlText.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    const hexMatches = line.match(HEX_COLOR_RE);
    if (hexMatches && hexMatches.length > 0) {
      for (const hex of hexMatches) uniqueHexes.add(hex.toUpperCase());
      ruleCount += 1;
      continue;
    }

    if (YAML_ALIAS_VALUE_RE.test(line)) {
      ruleCount += 1;
    }
  }

  if (uniqueHexes.size === 0 || ruleCount === 0) return null;
  return { ruleCount, hexCount: uniqueHexes.size };
}

/** Fetches Breu's YAML palette/theme source from GitHub with static baseline fallback. */
export async function syncBreuMeta(): Promise<LiveBreuMeta> {
  const toolCount = BREU_TOOL_TARGETS.length;
  const fallback: LiveBreuMeta = {
    ruleCount: BREU_FALLBACK_RULE_COUNT,
    toolCount,
    source: 'fallback',
  };

  for (const url of BREU_RAW_CANDIDATES) {
    try {
      const res = await fetch(url, {
        headers: { Accept: 'text/plain' },
        signal: AbortSignal.timeout(BREU_SYNC_TIMEOUT_MS),
        next: { revalidate: BREU_SYNC_REVALIDATE_SECONDS, tags: ['breu', 'github'] },
      });
      if (res.status === 404) continue;
      if (!res.ok) {
        console.warn(`[repoSync] Breu YAML (${url}) returned ${res.status}`);
        continue;
      }

      const summary = parseBreuYamlSummary(await res.text());
      if (summary && summary.hexCount >= Math.min(2, BREU_SWATCHES.length)) {
        return { ruleCount: summary.ruleCount, toolCount, source: 'live' };
      }
    } catch (err) {
      console.warn(`[repoSync] Breu YAML fetch failed (${url}):`, err);
    }
  }

  console.warn('[repoSync] Falling back to static Breu metadata');
  return fallback;
}
