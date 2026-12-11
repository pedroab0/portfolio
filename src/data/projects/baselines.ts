import type { DynamicProject, ProjectLiveMeta } from '../../types/projects.ts';

function createFallbackLiveMeta(
  primaryLanguage: string,
  overrides: Partial<ProjectLiveMeta> = {}
): ProjectLiveMeta {
  return {
    stars: null,
    latestRelease: null,
    npmVersion: null,
    dependencyCount: null,
    primaryLanguage,
    topics: [],
    pushedAt: null,
    license: null,
    ...overrides,
    source: 'fallback',
  };
}

export const FLAGSHIP_REPO_SLUGS: readonly string[] = [
  'breu',
  'swr-catalyst',
  'skills',
  'cnpj-vo',
];

export const FLAGSHIP_PROJECT_BASELINES: readonly DynamicProject[] = [
  {
    slug: 'breu',
    fileId: 'projects/breu.theme',
    title: 'Breu Theme',
    language: 'YAML Theme',
    tag: { en: '5 stars', pt: '5 estrelas' },
    summary: {
      en: 'Pure #000000 dark theme with 110 color rules across 5 dev tools',
      pt: 'Tema dark #000000 puro com 110 regras de cor em 5 ferramentas dev',
    },
    accent: 'purple',
    interactiveBadge: { en: 'Token & WCAG Lab', pt: 'Lab de Tokens & WCAG' },
    snippet: 'npx @pedroab0/breu',
    stack: ['Node.js', 'JavaScript', 'HTML5 / CSS3', 'Git', 'GitHub Actions'],
    repoUrl: 'https://github.com/pedroab0/breu',
    npmPackage: '@pedroab0/breu',
    npmStartDate: '2026-10-01',
    hasCustomView: true,
    order: 10,
    live: createFallbackLiveMeta('JavaScript', { stars: 5 }),
  },
  {
    slug: 'swr-catalyst',
    fileId: 'projects/swr-catalyst.ts',
    title: 'swr-catalyst',
    language: 'TypeScript',
    tag: { en: '~3KB', pt: '~3KB' },
    summary: {
      en: 'Type-safe SWR mutation hooks with optimistic updates and automatic rollback',
      pt: 'Hooks tipados de mutação para SWR com optimistic UI e rollback automático',
    },
    accent: 'green',
    interactiveBadge: { en: 'Live SWR Sandbox', pt: 'Sandbox SWR ao vivo' },
    snippet: 'useSWRCreate / useSWRUpdate / useSWRDelete',
    stack: ['TypeScript', 'React', 'SWR', 'Vitest', 'Git', 'GitHub Actions'],
    repoUrl: 'https://github.com/pedroab0/swr-catalyst',
    homepageUrl: 'https://swr-catalyst-demo.vercel.app',
    npmPackage: 'swr-catalyst',
    npmStartDate: '2025-10-01',
    hasCustomView: true,
    order: 20,
    live: createFallbackLiveMeta('TypeScript', { dependencyCount: 0, license: 'MIT' }),
  },
  {
    slug: 'skills',
    fileId: 'projects/agent-skills.md',
    title: '@pedroab0/skills',
    language: 'Markdown',
    tag: { en: 'npm', pt: 'npm' },
    summary: {
      en: 'Modular zero-dependency Agent Skills and Figma spec-driven pipeline',
      pt: 'Agent Skills modulares sem dependências e pipeline Figma spec-driven',
    },
    accent: 'pink',
    interactiveBadge: { en: 'CLI Builder', pt: 'Construtor CLI' },
    snippet: 'npx @pedroab0/skills@latest',
    stack: ['TypeScript', 'Node.js', 'Figma', 'Git'],
    repoUrl: 'https://github.com/pedroab0/skills',
    npmPackage: '@pedroab0/skills',
    npmStartDate: '2026-10-01',
    hasCustomView: true,
    order: 30,
    live: createFallbackLiveMeta('TypeScript', { dependencyCount: 0 }),
  },
  {
    slug: 'cnpj-vo',
    fileId: 'projects/cnpj-vo.ts',
    title: 'cnpj-vo',
    language: 'TypeScript',
    tag: { en: 'DDD', pt: 'DDD' },
    summary: {
      en: 'Zero-dependency DDD Value Object for numeric and alphanumeric CNPJ',
      pt: 'Value Object DDD sem dependências para CNPJ numérico e alfanumérico',
    },
    accent: 'orange',
    interactiveBadge: { en: 'Live Validator', pt: 'Validador ao vivo' },
    snippet: 'CNPJ.create("11.222.333/0001-81")',
    stack: ['TypeScript', 'Node.js', 'Jest', 'tsup', 'Git'],
    repoUrl: 'https://github.com/pedroab0/cnpj-vo',
    npmPackage: 'cnpj-vo',
    npmStartDate: '2026-12-09',
    hasCustomView: true,
    order: 40,
    live: createFallbackLiveMeta('TypeScript', { dependencyCount: 0 }),
  },
];
