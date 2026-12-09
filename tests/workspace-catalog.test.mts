import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { CAREER_ENTRIES } from '../src/data/career/index.ts';
import {
  FLAGSHIP_PROJECT_BASELINES,
  FLAGSHIP_REPO_SLUGS,
} from '../src/data/projects/baselines.ts';
import {
  buildStackIndex,
  getSkillCategoryLabel,
  getSkillReferences,
} from '../src/lib/stackGraph/index.ts';
import {
  buildWorkspaceFiles,
  computeYearsOfExperience,
  getWorkspaceCatalog,
  isValidWorkspaceFileId,
} from '../src/lib/workspace/index.ts';
import {
  autocompleteTerminalInput,
  resolveFileTarget,
} from '../src/lib/terminal/autocomplete.ts';
import type { DynamicProject } from '../src/types/projects.ts';

const DISCOVERED_DEMO_PROJECT: DynamicProject = {
  slug: 'demo-cli',
  fileId: 'projects/demo-cli.md',
  title: 'demo-cli',
  language: 'TypeScript',
  tag: { en: 'CLI', pt: 'CLI' },
  summary: {
    en: 'Discovered TypeScript CLI repository for portfolio testing',
    pt: 'Repositório CLI TypeScript descoberto para testes do portfólio',
  },
  accent: 'cyan',
  interactiveBadge: { en: 'GitHub Repo', pt: 'Repo GitHub' },
  snippet: 'npx demo-cli',
  stack: ['Node.js', 'portfolio', 'open-source'],
  repoUrl: 'https://github.com/pedroab0/demo-cli',
  hasCustomView: false,
  order: 100,
  live: {
    stars: 3,
    latestRelease: 'v1.0.0',
    npmVersion: null,
    dependencyCount: 0,
    primaryLanguage: 'TypeScript',
    topics: ['portfolio', 'open-source', 'cli'],
    pushedAt: '2026-11-01T00:00:00Z',
    license: 'MIT',
    source: 'live',
  },
};

describe('workspace/metrics', () => {
  it('computes completed years of experience from earliest career startDateIso', () => {
    assert.equal(
      computeYearsOfExperience(CAREER_ENTRIES, new Date('2026-12-09T00:00:00Z')),
      '5+'
    );
    assert.equal(
      computeYearsOfExperience(CAREER_ENTRIES, new Date('2027-11-01T00:00:00Z')),
      '6+'
    );
    assert.equal(
      computeYearsOfExperience(CAREER_ENTRIES, new Date('2027-09-30T00:00:00Z')),
      '5+'
    );
    assert.equal(
      computeYearsOfExperience(CAREER_ENTRIES, new Date('2027-10-01T00:00:00Z')),
      '6+'
    );
  });

  it('falls back to 5+ when career list is empty', () => {
    assert.equal(computeYearsOfExperience([], new Date('2026-12-09T00:00:00Z')), '5+');
  });
});

describe('workspace/buildFiles', () => {
  it('builds dynamic project, career, and core workspace files and validates ids', () => {
    assert.deepEqual(FLAGSHIP_REPO_SLUGS, ['breu', 'swr-catalyst', 'skills', 'cnpj-vo']);

    const files = buildWorkspaceFiles(
      [...FLAGSHIP_PROJECT_BASELINES, DISCOVERED_DEMO_PROJECT],
      CAREER_ENTRIES,
      4
    );

    const projectFiles = files.filter((file) => file.folder === 'projects');
    const careerFiles = files.filter((file) => file.folder === 'career');
    const recommendations = files.find((file) => file.id === 'recommendations.md');

    assert.equal(projectFiles.length, 5);
    assert.equal(careerFiles.length, 3);
    assert.equal(files.length, 13);
    assert.equal(recommendations?.tag.en, '4 reviews');
    assert.equal(recommendations?.tag.pt, '4 recomendações');
    assert.equal(isValidWorkspaceFileId('projects/demo-cli.md', files), true);
    assert.equal(isValidWorkspaceFileId('projects/nonexistent.md', files), false);
  });
});

describe('stackGraph/buildStackIndex', () => {
  it('indexes dynamic projects under curated stack categories only', () => {
    const index = buildStackIndex(
      [...FLAGSHIP_PROJECT_BASELINES, DISCOVERED_DEMO_PROJECT],
      CAREER_ENTRIES
    );

    const tsRefs = index.getReferences('TypeScript');
    const demoRef = tsRefs.find((ref) => ref.fileId === 'projects/demo-cli.md');
    const swrRef = tsRefs.find((ref) => ref.fileId === 'projects/swr-catalyst.ts');

    assert.ok(demoRef);
    assert.deepEqual(demoRef.subtitle, DISCOVERED_DEMO_PROJECT.interactiveBadge);
    assert.ok(swrRef);
    assert.deepEqual(swrRef.subtitle, { en: 'Live SWR Sandbox', pt: 'Sandbox SWR ao vivo' });

    assert.equal(index.getCategoryLabel('TypeScript')?.en, 'Core');
    assert.equal(index.getCategoryLabel('portfolio'), null);
    assert.equal(index.getCategoryLabel('open-source'), null);
    assert.deepEqual(index.getReferences('portfolio'), []);
    assert.deepEqual(index.getReferences('open-source'), []);

    const nextAuthRefs = index.getReferences('NextAuth');
    assert.equal(
      nextAuthRefs.some((ref) => ref.fileId === 'career/kivid.log'),
      true
    );
    assert.equal(index.getCategoryLabel('NextAuth')?.en, 'Auth, Quality & Ops');
  });

  it('keeps backwards-compatible default skill helpers working', () => {
    const refs = getSkillReferences('SWR');
    assert.equal(
      refs.some((ref) => ref.fileId === 'projects/swr-catalyst.ts'),
      true
    );
    assert.equal(
      refs.some((ref) => ref.fileId === 'career/kivid.log'),
      true
    );
    assert.equal(getSkillCategoryLabel('SWR')?.en, 'State, Forms & Realtime');
  });
});

describe('workspace/getWorkspaceCatalog', () => {
  it('assembles enriched catalog from parallel sources and tags Credly requests with credly', async () => {
    const originalFetch = globalThis.fetch;
    let credlyTags: string[] | undefined;

    globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
      if (url.includes('credly.com/users/pedroab0/badges.json')) {
        credlyTags = (init as { next?: { tags?: string[] } } | undefined)?.next?.tags;
        return new Response(JSON.stringify({ data: [] }), { status: 200 });
      }
      if (url.includes('api.github.com/users/pedroab0/repos')) {
        return new Response(
          JSON.stringify([
            {
              name: 'demo-cli',
              description: 'Dynamic CLI project',
              html_url: 'https://github.com/pedroab0/demo-cli',
              homepage: null,
              language: 'TypeScript',
              stargazers_count: 12,
              topics: ['portfolio', 'cli'],
              pushed_at: '2026-11-10T00:00:00Z',
              default_branch: 'main',
              private: false,
              fork: false,
              archived: false,
              license: { spdx_id: 'MIT' },
            },
          ]),
          { status: 200 }
        );
      }
      if (url.includes('raw.githubusercontent.com/pedroab0/demo-cli/main/.portfolio.json')) {
        return new Response(JSON.stringify({ npmPackage: 'demo-cli', npmStartDate: '2026-01-01' }), { status: 200 });
      }
      if (url.includes('registry.npmjs.org/demo-cli/latest')) {
        return new Response(
          JSON.stringify({ version: '2.4.0', dependencies: { picocolors: '^1.0.0' }, license: 'MIT' }),
          { status: 200 }
        );
      }
      if (url.includes('api.npmjs.org/downloads/range/') && url.includes('/demo-cli')) {
        return new Response(JSON.stringify({ downloads: [{ downloads: 420 }] }), { status: 200 });
      }
      return new Response('Not Found', { status: 404 });
    }) as typeof fetch;

    try {
      const catalog = await getWorkspaceCatalog();
      assert.ok(credlyTags?.includes('credly'));
      assert.ok(credlyTags?.includes('credly-badges'));

      const demo = catalog.projects.find((p) => p.slug === 'demo-cli');
      assert.ok(demo);
      assert.equal(demo.live.npmVersion, '2.4.0');
      assert.equal(demo.live.dependencyCount, 1);
      assert.equal(demo.live.downloads?.total, 420);
      assert.equal(isValidWorkspaceFileId(demo.fileId, catalog.files), true);
      assert.ok(catalog.skillsCatalog.length > 0);
      assert.ok(catalog.breuMeta.ruleCount > 0);
      assert.ok(catalog.credlyBadges.length > 0);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});

describe('terminal/dynamic autocomplete', () => {
  it('resolves and autocompletes newly discovered dynamic projects by slug and fileId', () => {
    const projects = [...FLAGSHIP_PROJECT_BASELINES, DISCOVERED_DEMO_PROJECT];
    const files = buildWorkspaceFiles(projects, CAREER_ENTRIES, 4);

    assert.equal(resolveFileTarget('demo-cli', files, projects), 'projects/demo-cli.md');
    assert.equal(resolveFileTarget('projects/demo-cli.md', files, projects), 'projects/demo-cli.md');
    assert.equal(autocompleteTerminalInput('open demo', files, projects), 'open demo-cli');
    assert.equal(autocompleteTerminalInput('cat projects/demo', files, projects), 'cat projects/demo-cli.md');
  });
});
