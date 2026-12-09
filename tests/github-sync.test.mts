import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  FLAGSHIP_PROJECT_BASELINES,
  FLAGSHIP_REPO_SLUGS,
} from '../src/data/projects/baselines.ts';
import {
  discoverPortfolioProjects,
  extractReadmePreview,
  filterEligibleRepos,
  getPortfolioTopic,
  parsePortfolioManifest,
  type GitHubRepoApiItem,
} from '../src/lib/github/index.ts';

function makeRepo(overrides: Partial<GitHubRepoApiItem> & { name: string }): GitHubRepoApiItem {
  return {
    description: 'Sample repository description',
    html_url: `https://github.com/pedroab0/${overrides.name}`,
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 1,
    topics: [],
    pushed_at: '2026-12-01T12:00:00Z',
    default_branch: 'main',
    private: false,
    fork: false,
    archived: false,
    license: { spdx_id: 'MIT', name: 'MIT License' },
    ...overrides,
  };
}

describe('github/constants', () => {
  it('defaults portfolio topic to "portfolio" and respects PORTFOLIO_GITHUB_TOPIC', () => {
    const prev = process.env.PORTFOLIO_GITHUB_TOPIC;
    try {
      delete process.env.PORTFOLIO_GITHUB_TOPIC;
      assert.equal(getPortfolioTopic(), 'portfolio');

      process.env.PORTFOLIO_GITHUB_TOPIC = 'showcase';
      assert.equal(getPortfolioTopic(), 'showcase');
    } finally {
      if (prev === undefined) {
        delete process.env.PORTFOLIO_GITHUB_TOPIC;
      } else {
        process.env.PORTFOLIO_GITHUB_TOPIC = prev;
      }
    }
  });
});

describe('github/filterEligibleRepos', () => {
  it('excludes private, fork, and archived repos even with portfolio topic or flagship slug', () => {
    const repos: GitHubRepoApiItem[] = [
      makeRepo({ name: 'secret-tool', private: true, topics: ['portfolio'] }),
      makeRepo({ name: 'breu', private: true, topics: ['portfolio'] }),
      makeRepo({ name: 'forked-lib', fork: true, topics: ['portfolio'] }),
      makeRepo({ name: 'archived-cli', archived: true, topics: ['portfolio'] }),
      makeRepo({ name: 'unrelated-repo', topics: ['experiments'] }),
      makeRepo({ name: 'swr-catalyst', topics: ['react'] }),
      makeRepo({ name: 'new-portfolio-app', topics: ['Portfolio', 'cli'] }),
    ];

    const eligible = filterEligibleRepos(repos, 'portfolio', FLAGSHIP_REPO_SLUGS);
    assert.deepEqual(
      eligible.map((r) => r.name),
      ['swr-catalyst', 'new-portfolio-app']
    );
  });
});

describe('github/parsePortfolioManifest', () => {
  it('returns null for non-object inputs', () => {
    assert.equal(parsePortfolioManifest(null), null);
    assert.equal(parsePortfolioManifest(undefined), null);
    assert.equal(parsePortfolioManifest('invalid'), null);
    assert.equal(parsePortfolioManifest(123), null);
    assert.equal(parsePortfolioManifest(['a', 'b']), null);
  });

  it('drops invalid accents and unsafe homepageUrl while keeping valid manifest fields', () => {
    const warnings: unknown[][] = [];
    const origWarn = console.warn;
    console.warn = (...args: unknown[]) => {
      warnings.push(args);
    };

    try {
      const parsed = parsePortfolioManifest({
        title: 'Edge Cache Kit',
        fileName: 'edge-cache.ts',
        accent: 'neon-red',
        homepageUrl: 'javascript:alert(1)',
        npmPackage: '@pedroab0/edge-cache',
        npmStartDate: '2026-05-01',
        snippet: 'npx @pedroab0/edge-cache',
        summary: {
          en: 'Lightweight edge caching toolkit',
          pt: 'Kit leve de cache na borda',
        },
        badge: { en: 'Edge Toolkit', pt: 'Kit Edge' },
        highlights: {
          en: ['Zero dependencies', 'Sub-millisecond lookups'],
          pt: ['Zero dependências', 'Consultas sub-milissegundo'],
        },
        stack: ['TypeScript', 'Node.js'],
        featuredOrder: 50,
      });

      assert.ok(parsed);
      assert.equal(parsed.accent, undefined);
      assert.equal(parsed.homepageUrl, undefined);
      assert.equal(parsed.title, 'Edge Cache Kit');
      assert.equal(parsed.fileName, 'edge-cache.ts');
      assert.equal(parsed.npmPackage, '@pedroab0/edge-cache');
      assert.equal(parsed.npmStartDate, '2026-05-01');
      assert.equal(parsed.snippet, 'npx @pedroab0/edge-cache');
      assert.deepEqual(parsed.summary, {
        en: 'Lightweight edge caching toolkit',
        pt: 'Kit leve de cache na borda',
      });
      assert.deepEqual(parsed.badge, { en: 'Edge Toolkit', pt: 'Kit Edge' });
      assert.deepEqual(parsed.highlights, {
        en: ['Zero dependencies', 'Sub-millisecond lookups'],
        pt: ['Zero dependências', 'Consultas sub-milissegundo'],
      });
      assert.deepEqual(parsed.stack, ['TypeScript', 'Node.js']);
      assert.equal(parsed.featuredOrder, 50);
      assert.ok(warnings.length >= 2);
    } finally {
      console.warn = origWarn;
    }
  });

  it('accepts valid https homepageUrl and accent, and drops http or path-traversal fileName', () => {
    const origWarn = console.warn;
    console.warn = () => {};
    try {
      const valid = parsePortfolioManifest({
        accent: 'cyan',
        homepageUrl: 'https://demo.example.com/app',
        fileName: '../escape.md',
      });
      assert.ok(valid);
      assert.equal(valid.accent, 'cyan');
      assert.equal(valid.homepageUrl, 'https://demo.example.com/app');
      assert.equal(valid.fileName, undefined);

      const insecure = parsePortfolioManifest({
        homepageUrl: 'http://insecure.example.com',
        fileName: '.',
        npmPackage: '../evil?foo=1',
      });
      assert.ok(insecure);
      assert.equal(insecure.homepageUrl, undefined);
      assert.equal(insecure.fileName, undefined);
      assert.equal(insecure.npmPackage, undefined);
    } finally {
      console.warn = origWarn;
    }
  });
});

describe('github/extractReadmePreview', () => {
  it('strips badges, images, HTML comments, HTML tags, code blocks, and headings', () => {
    const readme = [
      '<!-- internal build comment',
      'multiline comment -->',
      '<p align="center"><img src="https://example.com/banner.png" alt="Logo" /></p>',
      '# My Awesome Tool',
      '',
      '[![npm version](https://img.shields.io/npm/v/demo.svg)](https://www.npmjs.com/package/demo)',
      '![build status](https://img.shields.io/badge/build-passing-brightgreen)',
      '',
      'A **fast** CLI utility for [typed schemas](https://example.com) with zero config.',
      '',
      'Works seamlessly in Node 26 and CI pipelines.',
      '',
      '## Features',
      '- Generates **strict** TypeScript types automatically',
      '- Validates payloads with `zero` external dependencies',
      '* Exports deterministic JSON diffs',
      '1. Integrates with GitHub Actions',
      '',
      '```ts',
      'const ignored = true;',
      '```',
      '',
      'Third paragraph should not be included in excerpt.',
    ].join('\n');

    const preview = extractReadmePreview(readme);

    assert.equal(preview.excerpt.includes('img.shields.io'), false);
    assert.equal(preview.excerpt.includes('<!--'), false);
    assert.equal(preview.excerpt.includes('<img'), false);
    assert.equal(preview.excerpt.includes('# My Awesome Tool'), false);
    assert.equal(preview.excerpt.includes('const ignored'), false);
    assert.match(preview.excerpt, /A fast CLI utility for typed schemas with zero config\./);
    assert.match(preview.excerpt, /Works seamlessly in Node 26 and CI pipelines\./);
    assert.equal(preview.excerpt.includes('Third paragraph'), false);

    assert.deepEqual(preview.bullets, [
      'Generates strict TypeScript types automatically',
      'Validates payloads with zero external dependencies',
      'Exports deterministic JSON diffs',
      'Integrates with GitHub Actions',
    ]);
  });

  it('caps bullets at 6 items and truncates long excerpts and bullets safely', () => {
    const longBullet = 'x'.repeat(220);
    const readme = [
      'a'.repeat(450),
      '',
      ...Array.from({ length: 9 }, (_, i) => `- Item ${i + 1}: ${longBullet}`),
    ].join('\n');

    const preview = extractReadmePreview(readme);
    assert.ok(preview.excerpt.length <= 360);
    assert.equal(preview.bullets.length, 6);
    for (const bullet of preview.bullets) {
      assert.ok(bullet.length <= 160);
    }
  });
});

describe('github/discoverPortfolioProjects', () => {
  it('merges flagship baselines, discovers portfolio repos, extracts README when needed, and sorts properly', async () => {
    const origFetch = globalThis.fetch;
    const origWarn = console.warn;
    console.warn = () => {};
    const requestedUrls: string[] = [];

    globalThis.fetch = (async (input: string | URL | Request) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
      requestedUrls.push(url);

      if (url.includes('/users/pedroab0/repos')) {
        return new Response(
          JSON.stringify([
            makeRepo({
              name: 'breu',
              stargazers_count: 19,
              language: 'JavaScript',
              topics: ['theme', 'portfolio'],
            }),
            makeRepo({
              name: 'private-secret',
              private: true,
              topics: ['portfolio'],
            }),
            makeRepo({
              name: 'zeta-cli',
              description: 'CLI built for testing discovery',
              stargazers_count: 12,
              language: 'TypeScript',
              topics: ['portfolio', 'cli'],
              homepage: 'javascript:alert(1)',
            }),
            makeRepo({
              name: 'alpha-kit',
              description: 'Manifest-driven kit',
              stargazers_count: 4,
              language: 'TypeScript',
              topics: ['portfolio'],
            }),
          ]),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }

      if (url.includes('/repos/pedroab0/breu/releases/latest')) {
        return new Response(JSON.stringify({ tag_name: 'v2.4.0' }), { status: 200 });
      }
      if (url.includes('/repos/pedroab0/zeta-cli/releases/latest')) {
        return new Response(JSON.stringify({ tag_name: 'v0.9.0' }), { status: 200 });
      }
      if (url.includes('/repos/pedroab0/alpha-kit/releases/latest')) {
        return new Response(null, { status: 404 });
      }
      if (url.includes('/alpha-kit/main/.portfolio.json')) {
        return new Response(
          JSON.stringify({
            title: 'Alpha Kit',
            accent: 'cyan',
            featuredOrder: 100,
            homepageUrl: 'https://alpha-kit.dev',
            highlights: {
              en: ['Manifest highlight EN'],
              pt: ['Destaque manifesto PT'],
            },
          }),
          { status: 200 }
        );
      }
      if (url.includes('/zeta-cli/main/README.md')) {
        return new Response(
          '# Zeta CLI\n\nFast command runner for local workspaces.\n\n- Zero setup\n- Native Node 26',
          { status: 200 }
        );
      }
      return new Response(null, { status: 404 });
    }) as typeof fetch;

    try {
      const projects = await discoverPortfolioProjects();

      // 4 flagship baselines (breu live + 3 fallback) + 2 discovered (zeta-cli, alpha-kit)
      assert.equal(projects.length, 6);
      assert.equal(projects.some((p) => p.slug === 'private-secret'), false);

      // Order ascending (10, 20, 30, 40, then 100 sorted by stars desc: zeta-cli 12 > alpha-kit 4)
      assert.deepEqual(
        projects.map((p) => p.slug),
        ['breu', 'swr-catalyst', 'skills', 'cnpj-vo', 'zeta-cli', 'alpha-kit']
      );

      const breu = projects.find((p) => p.slug === 'breu');
      assert.equal(breu?.live.source, 'live');
      assert.equal(breu?.live.stars, 19);
      assert.equal(breu?.live.latestRelease, 'v2.4.0');
      assert.equal(breu?.hasCustomView, true);

      const swr = projects.find((p) => p.slug === 'swr-catalyst');
      assert.equal(swr?.live.source, 'fallback');

      const zeta = projects.find((p) => p.slug === 'zeta-cli');
      assert.equal(zeta?.hasCustomView, false);
      assert.equal(zeta?.homepageUrl, undefined);
      assert.equal(zeta?.live.latestRelease, 'v0.9.0');
      assert.deepEqual(zeta?.live.highlights?.en, ['Zero setup', 'Native Node 26']);
      assert.match(zeta?.live.readmeExcerpt?.en ?? '', /Fast command runner/);

      const alpha = projects.find((p) => p.slug === 'alpha-kit');
      assert.equal(alpha?.title, 'Alpha Kit');
      assert.equal(alpha?.homepageUrl, 'https://alpha-kit.dev');
      assert.deepEqual(alpha?.live.highlights?.en, ['Manifest highlight EN']);

      // README should not be fetched for flagship repos or repos with manifest highlights
      assert.equal(requestedUrls.some((u) => u.includes('/breu/main/README.md')), false);
      assert.equal(requestedUrls.some((u) => u.includes('/alpha-kit/main/README.md')), false);
      assert.equal(requestedUrls.some((u) => u.includes('/zeta-cli/main/README.md')), true);
    } finally {
      globalThis.fetch = origFetch;
      console.warn = origWarn;
    }
  });

  it('returns cloned flagship fallback baselines on 403/rate-limit without throwing', async () => {
    const origFetch = globalThis.fetch;
    const origWarn = console.warn;
    const warnings: unknown[][] = [];
    console.warn = (...args: unknown[]) => warnings.push(args);

    globalThis.fetch = (async () =>
      new Response(JSON.stringify({ message: 'API rate limit exceeded' }), {
        status: 403,
      })) as typeof fetch;

    try {
      const projects = await discoverPortfolioProjects();
      assert.equal(projects.length, FLAGSHIP_PROJECT_BASELINES.length);
      assert.deepEqual(
        projects.map((p) => p.slug),
        FLAGSHIP_PROJECT_BASELINES.map((p) => p.slug)
      );
      for (const project of projects) {
        assert.equal(project.live.source, 'fallback');
      }
      assert.notEqual(projects[0], FLAGSHIP_PROJECT_BASELINES[0]);
      assert.notEqual(projects[0].live, FLAGSHIP_PROJECT_BASELINES[0].live);
      assert.ok(warnings.length > 0);
    } finally {
      globalThis.fetch = origFetch;
      console.warn = origWarn;
    }
  });

  it('sends required GitHub headers with optional GITHUB_TOKEN and falls back on network failure', async () => {
    const origFetch = globalThis.fetch;
    const origWarn = console.warn;
    const origToken = process.env.GITHUB_TOKEN;
    console.warn = () => {};

    let capturedHeaders: Record<string, string> | undefined;
    process.env.GITHUB_TOKEN = 'test-token-123';

    globalThis.fetch = (async (_input: string | URL | Request, init?: RequestInit) => {
      capturedHeaders = init?.headers as Record<string, string> | undefined;
      throw new DOMException('The operation was aborted due to timeout', 'TimeoutError');
    }) as typeof fetch;

    try {
      const projects = await discoverPortfolioProjects();
      assert.equal(capturedHeaders?.Accept, 'application/vnd.github+json');
      assert.equal(capturedHeaders?.['X-GitHub-Api-Version'], '2022-11-28');
      assert.equal(capturedHeaders?.Authorization, 'Bearer test-token-123');
      assert.equal(projects.length, FLAGSHIP_PROJECT_BASELINES.length);
      assert.equal(projects.every((p) => p.live.source === 'fallback'), true);
    } finally {
      globalThis.fetch = origFetch;
      console.warn = origWarn;
      if (origToken === undefined) {
        delete process.env.GITHUB_TOKEN;
      } else {
        process.env.GITHUB_TOKEN = origToken;
      }
    }
  });
});
