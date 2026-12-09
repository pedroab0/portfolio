import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import { auditProjectView } from '../.agents/skills/new-project-view/scripts/check-view.mts';

describe('new-project-view deterministic gate', () => {
  const registryPath = path.resolve('src/components/views/projects/registry.ts');

  it('passes on existing compliant flagship custom views', () => {
    for (const viewName of [
      'CnpjVoProjectView',
      'BreuProjectView',
      'SwrCatalystProjectView',
      'AgentSkillsProjectView',
    ]) {
      const result = auditProjectView(
        path.resolve('src/components/views/projects', viewName),
        registryPath
      );
      assert.equal(
        result.ok,
        true,
        `Expected ${viewName} to pass, got errors: ${result.errors.join('; ')}`
      );
      assert.equal(
        result.warnings.length,
        0,
        `Expected ${viewName} to have 0 warnings, got: ${result.warnings.join('; ')}`
      );
      assert.ok(Object.keys(result.fileLineCounts).length > 0);
    }
  });

  it('rejects a nonexistent view directory', () => {
    const result = auditProjectView(
      path.resolve('src/components/views/projects/DoesNotExistView'),
      registryPath
    );
    assert.equal(result.ok, false);
    assert.ok(result.errors.some((e) => e.toLowerCase().includes('does not exist')));
  });

  it('rejects a synthetic view with loose tsx, banned JSX patterns, missing use client, export mismatch, and layer violations', () => {
    const tmpRoot = mkdtempSync(path.join(os.tmpdir(), 'check-view-test-'));
    try {
      const viewDir = path.join(tmpRoot, 'DemoProjectView');
      const fakeRegistry = path.join(tmpRoot, 'registry.ts');
      mkdirSync(viewDir, { recursive: true });

      writeFileSync(
        fakeRegistry,
        `const OtherView = dynamic(() => import('./OtherView').then((m) => m.OtherView));\n`,
        'utf8'
      );

      writeFileSync(
        path.join(viewDir, 'index.tsx'),
        [
          "import { WorkspaceShell } from '@/components/workspace/WorkspaceShell';",
          "import { BreuProjectView } from '../BreuProjectView';",
          'export function WrongNameView(props: any) {',
          '  // project.live mentioned only in a comment',
          '  return (',
          '    <div data-project-view="generic" className="bg-[#123456] transition-all uppercase tracking-widest" dangerouslySetInnerHTML={{ __html: "x" }}>',
          '      {/* TODO(pt): translate */}',
          '      <img src="https://img.shields.io/badge/demo-pass-green" alt="badge" />',
          '      <p>Fast tool — built today · v1.0</p>',
          '    </div>',
          '  );',
          '}',
          '',
        ].join('\n'),
        'utf8'
      );

      writeFileSync(
        path.join(viewDir, 'LooseHelper.tsx'),
        'export function LooseHelper() { return <span style={{ color: "rgba(1,2,3,0.5)" }}>x</span>; }\n',
        'utf8'
      );

      const result = auditProjectView(viewDir, fakeRegistry);
      assert.equal(result.ok, false);
      assert.ok(result.errors.some((e) => e.includes('LooseHelper.tsx')), 'flags loose .tsx');
      assert.ok(result.errors.some((e) => e.includes('use client')), 'flags missing use client');
      assert.ok(result.errors.some((e) => e.includes('named export')), 'flags export name mismatch');
      assert.ok(result.errors.some((e) => e.includes('explicit any')), 'flags explicit any');
      assert.ok(result.errors.some((e) => e.includes('layer violation')), 'flags workspace import');
      assert.ok(result.errors.some((e) => e.includes('cross-view coupling')), 'flags sibling view import');
      assert.ok(result.errors.some((e) => e.includes('remote <img>')), 'flags remote img URL');
      assert.ok(result.errors.some((e) => e.includes('data-project-view="generic"')), 'flags generic data attr');
      assert.ok(result.errors.some((e) => e.includes('shouting micro-label')), 'flags uppercase tracking-widest');
      assert.ok(result.errors.some((e) => e.includes('dangerouslySetInnerHTML')), 'flags dangerouslySetInnerHTML');
      assert.ok(result.errors.some((e) => e.includes('TODO(')), 'flags TODO(pt)');
      assert.ok(result.errors.some((e) => e.includes('raw hex') || e.includes('rgba(')), 'flags raw hex/rgba');
      assert.ok(result.errors.some((e) => e.includes('transition-all')), 'flags transition-all');
      assert.ok(result.errors.some((e) => e.includes('em-dash')), 'flags em-dash');
      assert.ok(result.errors.some((e) => e.includes('dot-joined')), 'flags dot-joined metadata');
      assert.ok(result.errors.some((e) => e.includes('registry')), 'flags missing registry entry');
      assert.ok(result.errors.some((e) => e.includes('project.live')), 'flags missing project.live');
      assert.ok(result.errors.some((e) => e.includes('bilingual')), 'flags missing bilingual branching');
    } finally {
      rmSync(tmpRoot, { recursive: true, force: true });
    }
  });
});
