import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { scrubPrivateContacts } from './privacy.ts';
import type { LinkedInPositionRow, LinkedInSyncConfig, ScaffoldedCareerFile } from './types.ts';

const MONTHS: Readonly<Record<string, string>> = {
  jan: '01', feb: '02', fev: '02', mar: '03', apr: '04', abr: '04',
  may: '05', mai: '05', jun: '06', jul: '07', aug: '08', ago: '08',
  sep: '09', set: '09', oct: '10', out: '10', nov: '11', dec: '12', dez: '12',
};

function toSlug(company: string): string {
  return company.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'company';
}

function toConstName(slug: string): string {
  const base = slug.replace(/-+/g, '_').toUpperCase();
  return `${/^[0-9]/.test(base) ? `CAREER_${base}` : base}_CAREER`;
}

function toStartDateIso(startedOn: string): string {
  const match = startedOn.trim().match(/^([A-Za-z]{3})[a-z]*\s+(\d{4})$/);
  if (match) return `${match[2]}-${MONTHS[match[1].toLowerCase()] ?? '01'}-01`;
  const yearOnly = startedOn.trim().match(/^(\d{4})$/);
  return yearOnly ? `${yearOnly[1]}-01-01` : new Date().toISOString().slice(0, 10);
}

function resolvePeriod(position: LinkedInPositionRow, config: LinkedInSyncConfig) {
  const target = position.companyName.trim().toLowerCase();
  for (const [key, val] of Object.entries(config.dateOverrides ?? {})) {
    if (key.trim().toLowerCase() === target) return typeof val === 'string' ? { en: val, pt: val } : val;
  }
  const fb = `${position.startedOn.trim() || 'TODO(date)'} – ${position.finishedOn.trim() || 'Present'}`;
  return { en: fb, pt: `TODO(pt): ${fb}` };
}

/** Builds a non-destructive CareerEntry TypeScript module with TODO(pt) markers. */
export function buildCareerFileSource(
  position: LinkedInPositionRow,
  config: LinkedInSyncConfig
): ScaffoldedCareerFile {
  const slug = toSlug(position.companyName);
  const constName = toConstName(slug);
  const period = resolvePeriod(position, config);
  const startDateIso = toStartDateIso(position.startedOn);
  const summaryEn = scrubPrivateContacts(position.description) || 'TODO(en): Add role summary';
  const roleEn = position.title.trim() || 'Software Engineer';
  const locationEn = position.location.trim() || 'Remote';
  const commitSha = createHash('sha256').update(`${slug}:${startDateIso}:${roleEn}`).digest('hex').slice(0, 40);
  const q = JSON.stringify;

  const content = [
    `import type { CareerEntry } from '../../types/workspace.ts';`,
    ``,
    `export const ${constName}: CareerEntry = {`,
    `  id: 'career/${slug}.log',`,
    `  commitSha: '${commitSha}',`,
    `  productsShipped: 1,`,
    `  company: ${q(position.companyName.trim())},`,
    `  role: { en: ${q(roleEn)}, pt: ${q(`TODO(pt): ${roleEn}`)} },`,
    `  period: { en: ${q(period.en)}, pt: ${q(period.pt)} },`,
    `  startDateIso: '${startDateIso}',`,
    `  location: { en: ${q(locationEn)}, pt: ${q(`TODO(pt): ${locationEn}`)} },`,
    `  badge: { en: 'TODO(en): Highlight badge', pt: 'TODO(pt): Selo de destaque' },`,
    `  summary: { en: ${q(summaryEn)}, pt: 'TODO(pt): Traduzir resumo do cargo' },`,
    `  metrics: [],`,
    `  deliverables: [],`,
    `  impact: { en: 'TODO(en): Summarize measurable impact', pt: 'TODO(pt): Resumir impacto' },`,
    `  stack: [],`,
    `};`,
    ``,
  ].join('\n');

  return { slug, fileName: `${slug}.ts`, content };
}

/** Scaffolds only non-existing career files into `outDir`; never overwrites existing files. */
export function writeNewCareerFiles(
  positions: readonly LinkedInPositionRow[],
  config: LinkedInSyncConfig,
  outDir: string
): { created: string[]; skipped: string[] } {
  mkdirSync(outDir, { recursive: true });
  const created: string[] = [];
  const skipped: string[] = [];
  for (const pos of positions) {
    const { fileName, content } = buildCareerFileSource(pos, config);
    const outPath = path.join(outDir, fileName);
    if (existsSync(outPath)) { skipped.push(fileName); continue; }
    writeFileSync(outPath, content, 'utf8');
    created.push(fileName);
  }
  return { created, skipped };
}
