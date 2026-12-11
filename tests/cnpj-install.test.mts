import assert from 'node:assert/strict';
import { readdirSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';
import {
  DEFAULT_INSTALL_DIR,
  INSTALL_MODULES,
  MODULE_ORDER,
  buildFilePaths,
  buildInstallCommand,
  buildNpxCommand,
  getAutoDependencies,
  getRequiredNpmPackages,
  renderFileTree,
  resolveModules,
} from '../src/lib/cnpjInstall/index.ts';

const require = createRequire(import.meta.url);
const pkgRoot = join(dirname(fileURLToPath(import.meta.url)), '..', 'node_modules', 'cnpj-vo');

function listFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? listFiles(full) : [full];
  });
}

describe('cnpjInstall/resolveModules', () => {
  it('adds transitive dependencies in canonical order', () => {
    assert.deepEqual(resolveModules(['zod']), ['utils', 'core', 'zod']);
    assert.deepEqual(resolveModules(['docs', 'core']), ['utils', 'core', 'docs']);
    assert.deepEqual(resolveModules([]), []);
  });

  it('reports only implicit dependencies as auto-added', () => {
    assert.deepEqual(getAutoDependencies(['zod']), ['utils', 'core']);
    assert.deepEqual(getAutoDependencies(['core', 'utils']), []);
  });
});

describe('cnpjInstall/commands', () => {
  it('builds npx commands with canonical order, --dir and --dry-run', () => {
    assert.equal(buildNpxCommand([]), '');
    assert.equal(buildNpxCommand(['core']), 'npx cnpj-vo add core');
    assert.equal(buildNpxCommand(['zod', 'core']), 'npx cnpj-vo add core zod');
    assert.equal(buildNpxCommand(['core'], { dir: DEFAULT_INSTALL_DIR }), 'npx cnpj-vo add core');
    assert.equal(
      buildNpxCommand(['core'], { dir: ' src/lib/cnpj ', dryRun: true }),
      'npx cnpj-vo add core --dir src/lib/cnpj --dry-run'
    );
  });

  it('builds install commands per package manager', () => {
    assert.equal(buildInstallCommand('npm', ['cnpj-vo']), 'npm install cnpj-vo');
    assert.equal(buildInstallCommand('pnpm', ['cnpj-vo']), 'pnpm add cnpj-vo');
    assert.equal(buildInstallCommand('yarn', ['cnpj-vo', 'zod']), 'yarn add cnpj-vo zod');
    assert.equal(buildInstallCommand('bun', ['zod']), 'bun add zod');
  });

  it('lists npm packages only for modules that need them', () => {
    assert.deepEqual(getRequiredNpmPackages(['core']), []);
    assert.deepEqual(getRequiredNpmPackages(['zod']), ['zod']);
  });
});

describe('cnpjInstall/file tree', () => {
  it('always includes the generated barrel and renders directories first', () => {
    const paths = buildFilePaths(['utils']);
    assert.equal(paths[0], 'constants.ts');
    assert.ok(paths.includes('index.ts'));
    const lines = renderFileTree('src/domain/cnpj/', paths);
    assert.equal(lines[0], 'src/domain/cnpj/');
    assert.equal(lines[1], '├── utils/');
    assert.equal(lines.at(-1), '└── index.ts');
    assert.deepEqual(buildFilePaths([]), []);
  });
});

describe('cnpjInstall/modules vs published package', () => {
  it('covers exactly the files shipped under cnpj-vo/cnpj (barrel is generated)', () => {
    const shipped = listFiles(join(pkgRoot, 'cnpj'))
      .map((file) => relative(join(pkgRoot, 'cnpj'), file))
      .filter((file) => file !== 'index.ts')
      .sort();
    const declared = MODULE_ORDER.flatMap((id) => [...INSTALL_MODULES[id].files]).sort();
    assert.deepEqual(declared, shipped);
  });

  it('mirrors the CLI manifest dependencies and npm requirements', () => {
    const { MODULES } = require(join(pkgRoot, 'bin/lib/manifest.js')) as {
      MODULES: Record<string, { requires: string[]; npm: string[]; optional?: boolean }>;
    };
    for (const id of MODULE_ORDER) {
      assert.deepEqual([...INSTALL_MODULES[id].requires], MODULES[id].requires, `${id} requires`);
      assert.deepEqual([...INSTALL_MODULES[id].npm], MODULES[id].npm, `${id} npm`);
      assert.equal(INSTALL_MODULES[id].optional, Boolean(MODULES[id].optional), `${id} optional`);
    }
    assert.deepEqual(Object.keys(MODULES).sort(), [...MODULE_ORDER].sort());
  });
});
