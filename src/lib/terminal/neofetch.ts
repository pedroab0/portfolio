import { CAREER_ENTRIES, PROFILE } from '@/data/workspace';
import { BREU_FALLBACK_RULE_COUNT } from '@/lib/repoSync';
import { computeYearsOfExperience } from '@/lib/workspace';
import type { Lang } from '@/types/workspace';

/** Structured metadata row displayed beside the ASCII logo in `neofetch`. */
export interface NeofetchRow {
  label: string;
  value: string;
  tone: 'cyan' | 'green' | 'purple' | 'orange' | 'pink' | 'yellow';
}

/** Optional live catalog overrides injected into `getNeofetchRows`. */
export interface NeofetchOptions {
  projectCount?: number;
  breuRuleCount?: number;
}

/** Block-letter Breu ASCII banner rendered beside `neofetch` rows. */
export const NEOFETCH_ASCII = [
  '  ██████╗ ██████╗ ███████╗██╗   ██╗',
  '  ██╔══██╗██╔══██╗██╔════╝██║   ██║',
  '  ██████╔╝██████╔╝█████╗  ██║   ██║',
  '  ██╔══██╗██╔══██╗██╔══╝  ██║   ██║',
  '  ██████╔╝██║  ██║███████╗╚██████╔╝',
  '  ╚═════╝ ╚═╝  ╚═╝╚══════╝ ╚═════╝ ',
] as const;

/** Builds localized `neofetch` metadata rows using live catalog counts and career tenure. */
export function getNeofetchRows(lang: Lang, options: NeofetchOptions = {}): NeofetchRow[] {
  const isEn = lang === 'en';
  const years = computeYearsOfExperience(CAREER_ENTRIES);
  const projectCount = options.projectCount ?? 0;
  const ruleCount = options.breuRuleCount ?? BREU_FALLBACK_RULE_COUNT;

  return [
    { label: 'OS', value: 'Breu Glass OS (Next.js 16.5 / React 19)', tone: 'cyan' },
    { label: 'Host', value: `${PROFILE.handle}@portfolio`, tone: 'pink' },
    { label: 'Role', value: `${PROFILE.role[lang]} (${years} ${isEn ? 'yrs' : 'anos'})`, tone: 'green' },
    { label: 'Projects', value: `${projectCount} ${isEn ? 'open-source repos' : 'repos open-source'}`, tone: 'cyan' },
    { label: 'Location', value: PROFILE.location[lang], tone: 'orange' },
    { label: 'Status', value: PROFILE.availability[lang], tone: 'green' },
    { label: 'Stack', value: PROFILE.stackSummary.join(', '), tone: 'purple' },
    { label: 'Theme', value: `Breu (#000000 dark / ${ruleCount} ${isEn ? 'rules' : 'regras'})`, tone: 'yellow' },
  ];
}
