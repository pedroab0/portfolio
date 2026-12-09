import { resolveCanonicalSkillKey } from '../stackGraph/projectLinks.ts';
import {
  filterPositionsByPrivacy,
  isExcludedCompany,
  scrubPrivateContacts,
} from './privacy.ts';
import type {
  ExistingPortfolioSnapshot,
  LinkedInSyncConfig,
  LinkedInSyncReport,
  ParsedLinkedInExport,
} from './types.ts';

const LINKEDIN_SKILL_ALIASES: Readonly<Record<string, string>> = {
  'react.js': 'react',
  reactjs: 'react',
  nextjs: 'next.js',
  'next.js': 'next.js',
  'tailwind css': 'tailwindcss',
  'redux.js': 'redux / thunk',
  'redux thunk': 'redux / thunk',
  'docker swarm': 'docker & swarm',
  'cascading style sheets (css)': 'html5 / css3',
  'figma (software)': 'figma',
  'gatsby.js': 'gatsby',
  'node.js': 'node.js',
  'socket.io': 'socket.io',
};

function normalizeKey(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function normalizeUrl(url: string): string {
  return url.trim().toLowerCase().replace(/\/+$/, '');
}

function canonicalSkill(skill: string): string {
  const lower = skill.trim().toLowerCase();
  const mapped = LINKEDIN_SKILL_ALIASES[lower] ?? lower;
  return resolveCanonicalSkillKey(mapped);
}

/** Computes a non-destructive diff between a LinkedIn export and current portfolio data. */
export function computeLinkedInDiff(
  parsed: ParsedLinkedInExport,
  existing: ExistingPortfolioSnapshot,
  config: LinkedInSyncConfig
): LinkedInSyncReport {
  const { allowed, redacted } = filterPositionsByPrivacy(parsed.positions, config);
  const redactedCompanySet = new Set(redacted.map((r) => normalizeKey(r.company)).filter(Boolean));
  const companySet = new Set(existing.companies.map(normalizeKey));
  const newPositions = allowed.filter((pos) => !companySet.has(normalizeKey(pos.companyName)));

  const authorSet = new Set(existing.recommendationAuthors.map(normalizeKey));
  const newRecommendations = parsed.recommendations
    .filter((rec) => rec.status.trim().toUpperCase() === 'VISIBLE')
    .filter((rec) => !isExcludedCompany(rec.company, config) && !redactedCompanySet.has(normalizeKey(rec.company)))
    .filter((rec) => !authorSet.has(normalizeKey(`${rec.firstName} ${rec.lastName}`)))
    .map((rec) => ({ ...rec, text: scrubPrivateContacts(rec.text) }));

  const certNameSet = new Set(
    [...existing.certificateNames, ...(existing.credlyNames ?? [])].map(normalizeKey)
  );
  const certUrlSet = new Set(
    (existing.certificateUrls ?? []).map(normalizeUrl).filter(Boolean)
  );
  const newCertifications = parsed.certifications.filter((cert) => {
    const nameKey = normalizeKey(cert.name);
    const urlKey = normalizeUrl(cert.url);
    if (urlKey && certUrlSet.has(urlKey)) return false;
    return !certNameSet.has(nameKey);
  });

  const existingSkills = new Set(existing.stackItems.map(canonicalSkill));
  const seenUnmapped = new Set<string>();
  const unmappedSkills: string[] = [];

  for (const rawSkill of parsed.skills) {
    const skill = rawSkill.trim();
    if (!skill) continue;
    const key = canonicalSkill(skill);
    if (existingSkills.has(key) || seenUnmapped.has(key)) continue;
    seenUnmapped.add(key);
    unmappedSkills.push(skill);
  }

  return { newPositions, redactedPositions: redacted, newRecommendations, newCertifications, unmappedSkills };
}
