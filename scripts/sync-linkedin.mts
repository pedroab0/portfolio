import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { CAREER_ENTRIES } from '../src/data/career/index.ts';
import { LINKEDIN_CERTIFICATES } from '../src/data/certificates.ts';
import { RECOMMENDATIONS } from '../src/data/recommendations.ts';
import { STACK_CATEGORIES } from '../src/data/stack.ts';
import { FALLBACK_CREDLY_BADGES } from '../src/lib/credly/constants.ts';
import {
  computeLinkedInDiff,
  DEFAULT_LINKEDIN_SYNC_CONFIG,
  parseLinkedInExport,
  writeNewCareerFiles,
  type LinkedInSyncConfig,
} from '../src/lib/linkedinSync/index.ts';

function loadConfig(cwd: string, explicitPath?: string): LinkedInSyncConfig {
  const target = path.resolve(cwd, explicitPath ?? 'scripts/linkedin-sync.config.json');
  if (!existsSync(target)) {
    if (explicitPath) throw new Error(`Config file not found: ${explicitPath}`);
    return DEFAULT_LINKEDIN_SYNC_CONFIG;
  }
  const raw = JSON.parse(readFileSync(target, 'utf8')) as Partial<LinkedInSyncConfig>;
  return {
    excludeOpenEndedPositions: raw.excludeOpenEndedPositions ?? true,
    excludeCompanies: raw.excludeCompanies ?? DEFAULT_LINKEDIN_SYNC_CONFIG.excludeCompanies,
    allowCompanies: raw.allowCompanies ?? DEFAULT_LINKEDIN_SYNC_CONFIG.allowCompanies,
    dateOverrides: { ...DEFAULT_LINKEDIN_SYNC_CONFIG.dateOverrides, ...raw.dateOverrides },
  };
}

function readCsvText(sourcePath: string, fileName: string, zipEntries?: string[]): string {
  if (zipEntries) {
    const entry = zipEntries.find(
      (e) =>
        !e.startsWith('__MACOSX/') &&
        !e.startsWith('-') &&
        path.basename(e).toLowerCase() === fileName.toLowerCase()
    );
    return entry ? execFileSync('unzip', ['-p', sourcePath, entry], { encoding: 'utf8' }) : '';
  }
  const fullPath = path.join(sourcePath, fileName);
  return existsSync(fullPath) ? readFileSync(fullPath, 'utf8') : '';
}

const cwd = process.cwd();
const args = process.argv.slice(2);
const writeMode = args.includes('--write');
const configArg = args.find((a) => a.startsWith('--config='))?.slice('--config='.length);
const outDirArg = args.find((a) => a.startsWith('--out-dir='))?.slice('--out-dir='.length);
const sourceArg = args.find((a) => !a.startsWith('--')) ?? 'sources/linkedin';
const sourcePath = path.resolve(cwd, sourceArg);
if (!existsSync(sourcePath)) throw new Error(`LinkedIn export not found: ${sourceArg}`);

const config = loadConfig(cwd, configArg);
const zipEntries = sourcePath.toLowerCase().endsWith('.zip')
  ? execFileSync('unzip', ['-Z1', sourcePath], { encoding: 'utf8' }).split(/\r?\n/)
  : undefined;

const parsed = parseLinkedInExport({
  positionsCsv: readCsvText(sourcePath, 'Positions.csv', zipEntries),
  recommendationsCsv: readCsvText(sourcePath, 'Recommendations_Received.csv', zipEntries),
  certificationsCsv: readCsvText(sourcePath, 'Certifications.csv', zipEntries),
  skillsCsv: readCsvText(sourcePath, 'Skills.csv', zipEntries),
});

const report = computeLinkedInDiff(
  parsed,
  {
    companies: CAREER_ENTRIES.map((c) => c.company),
    recommendationAuthors: RECOMMENDATIONS.map((r) => r.author),
    certificateNames: LINKEDIN_CERTIFICATES.flatMap((c) => [c.name.en, c.name.pt]),
    certificateUrls: LINKEDIN_CERTIFICATES.map((c) => c.url),
    credlyNames: FALLBACK_CREDLY_BADGES.map((b) => b.name),
    stackItems: STACK_CATEGORIES.flatMap((cat) => [...cat.items]),
  },
  config
);

const redactedCounts = new Map<string, number>();
for (const r of report.redactedPositions) {
  redactedCounts.set(r.reason, (redactedCounts.get(r.reason) ?? 0) + 1);
}

console.log(`LinkedIn Sync (${writeMode ? 'WRITE' : 'DRY-RUN'}) — source: ${sourceArg}`);
console.log(`- New positions: ${report.newPositions.length}`);
for (const p of report.newPositions) console.log(`  • ${p.companyName} — ${p.title}`);
console.log(`- Redacted positions: ${report.redactedPositions.length}`);
for (const [reason, count] of redactedCounts) console.log(`  • ${count} redacted (${reason})`);
console.log(`- New recommendations (VISIBLE): ${report.newRecommendations.length}`);
for (const r of report.newRecommendations) console.log(`  • ${r.firstName} ${r.lastName} (${r.company})`);
console.log(`- New certifications: ${report.newCertifications.length}`);
for (const c of report.newCertifications) console.log(`  • ${c.name} — ${c.authority}`);
console.log(`- Unmapped skills (report-only): ${report.unmappedSkills.length}`);
if (report.unmappedSkills.length > 0) console.log(`  • ${report.unmappedSkills.join(', ')}`);

if (writeMode) {
  const outDir = path.resolve(cwd, outDirArg ?? 'src/data/career');
  const { created, skipped } = writeNewCareerFiles(report.newPositions, config, outDir);
  for (const file of created) console.log(`Created: ${path.join(outDirArg ?? 'src/data/career', file)}`);
  for (const file of skipped) console.log(`Skipped (already exists): ${path.join(outDirArg ?? 'src/data/career', file)}`);
}
