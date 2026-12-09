import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { AGENT_SKILLS_CATALOG } from '../src/data/projects/skillsCatalog.ts';
import { getDownloadsForProjects } from '../src/lib/downloads/index.ts';
import { parseNpmRegistryMeta } from '../src/lib/npm/index.ts';
import {
  mergeDiscoveredSkills,
  parseBreuYamlSummary,
  parseSkillFrontmatter,
} from '../src/lib/repoSync/index.ts';
import type { DynamicProject } from '../src/types/projects.ts';

function makeProject(slug: string, npmPackage?: string): DynamicProject {
  return {
    slug, fileId: `projects/${slug}.md`, title: slug, language: 'TypeScript',
    tag: { en: 'Lib', pt: 'Lib' }, summary: { en: 's', pt: 's' }, accent: 'cyan',
    interactiveBadge: { en: 'Repo', pt: 'Repo' }, snippet: '', stack: [],
    repoUrl: `https://github.com/pedroab0/${slug}`, npmPackage, npmStartDate: new Date().toISOString().slice(0, 10),
    hasCustomView: false, order: 1,
    live: {
      stars: 1, latestRelease: null, npmVersion: null, dependencyCount: null,
      primaryLanguage: 'TypeScript', topics: [], pushedAt: null, license: null, source: 'live',
    },
  };
}

describe('npm/parseNpmRegistryMeta', () => {
  it('parses zero deps, single dep, and rejects invalid inputs', () => {
    assert.deepEqual(
      parseNpmRegistryMeta({ version: '1.4.2', dependencies: {}, license: 'MIT' }),
      { version: '1.4.2', dependencyCount: 0, license: 'MIT' }
    );
    assert.deepEqual(parseNpmRegistryMeta({ version: '1.4.2', license: 'MIT' }), {
      version: '1.4.2', dependencyCount: 0, license: 'MIT',
    });
    assert.deepEqual(
      parseNpmRegistryMeta({ version: '2.0.0', dependencies: { swr: '^2.0.0' }, license: 'ISC' }),
      { version: '2.0.0', dependencyCount: 1, license: 'ISC' }
    );
    assert.equal(parseNpmRegistryMeta(null), null);
    assert.equal(parseNpmRegistryMeta({}), null);
    assert.equal(parseNpmRegistryMeta({ version: '   ' }), null);
    assert.equal(parseNpmRegistryMeta(['1.0.0']), null);
  });
});

describe('repoSync/skills', () => {
  it('parses YAML frontmatter name and description and rejects missing fields', () => {
    const md = '---\nname: "deploy-guard"\ndescription: \'Checks release readiness\'\n---\n# Body';
    assert.deepEqual(parseSkillFrontmatter(md), {
      name: 'deploy-guard', description: 'Checks release readiness',
    });
    assert.equal(parseSkillFrontmatter('# No frontmatter'), null);
    assert.equal(parseSkillFrontmatter('---\nname: only-name\n---\n'), null);
  });

  it('appends unknown discovered skills while preserving all baseline entries intact', () => {
    const merged = mergeDiscoveredSkills(AGENT_SKILLS_CATALOG, [
      { id: 'figma-extractor', name: 'duplicate', description: 'Should be ignored' },
      { id: 'deploy-guard', name: 'deploy-guard', description: 'Checks release readiness' },
    ]);
    assert.equal(merged.length, AGENT_SKILLS_CATALOG.length + 1);
    assert.equal(merged[0].title, AGENT_SKILLS_CATALOG[0].title);
    assert.equal(merged[0].tagline.en, AGENT_SKILLS_CATALOG[0].tagline.en);
    assert.equal(merged.at(-1)?.id, 'deploy-guard');
    assert.equal(merged.at(-1)?.tagline.en, 'Checks release readiness');
  });
});

describe('repoSync/breu', () => {
  it('counts hex color rules in YAML and returns null when none are found', () => {
    const yaml = '# #123456\npalette:\n  bg: &BG "#000000"\n  fg: &FG "#F8F8F2"\ncolors:\n  editor.background: *BG\n  editor.foreground: "#F8F8F2"';
    assert.deepEqual(parseBreuYamlSummary(yaml), { ruleCount: 4, hexCount: 2 });
    assert.equal(parseBreuYamlSummary('# only comments\nname: breu\n'), null);
    assert.equal(parseBreuYamlSummary(''), null);
  });
});

describe('downloads/getDownloadsForProjects', () => {
  it('resolves dynamic npm projects, flagship slugs, and skips non-npm projects', async () => {
    const originalFetch = globalThis.fetch;
    globalThis.fetch = (async () =>
      new Response(JSON.stringify({ downloads: [{ downloads: 42 }] }), {
        status: 200, headers: { 'Content-Type': 'application/json' },
      })) as typeof fetch;
    try {
      const stats = await getDownloadsForProjects([
        makeProject('swr-catalyst', 'swr-catalyst'),
        makeProject('custom-pkg', '@pedroab0/custom-pkg'),
        makeProject('no-npm-repo'),
      ]);
      assert.deepEqual(stats['swr-catalyst'], { total: 42, source: 'live' });
      assert.deepEqual(stats['custom-pkg'], { total: 42, source: 'live' });
      assert.equal(stats['no-npm-repo'], undefined);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});
