import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { BREU_TARGET_PRESETS, BREU_TOOL_TARGETS } from '../src/data/breu.ts';
import {
  BREU_CLI_AI_TOOLS,
  BREU_CLI_TOOL_ORDER,
  BREU_CLI_TOOLS,
  BREU_GLOBAL_INSTALL_CMD,
  buildBreuCliCommand,
  buildBreuSingleToolCommand,
  canUseBreuLocalScope,
  canUseBreuSymlink,
} from '../src/lib/breuCli/index.ts';

describe('breuCli/catalog', () => {
  it('stays aligned with all 7 Breu target presets including T3 Code and Claude Code', () => {
    assert.equal(BREU_TOOL_TARGETS.length, 7);
    assert.equal(BREU_CLI_TOOLS.length, 7);
    assert.deepEqual(BREU_CLI_TOOL_ORDER, [
      'vscode',
      'warp',
      'zsh',
      'gemini',
      'opencode',
      't3code',
      'claude',
    ]);
    assert.deepEqual(BREU_CLI_AI_TOOLS, ['gemini', 'opencode', 't3code', 'claude']);
    assert.equal(buildBreuSingleToolCommand('claude'), 'npx @pedroab0/breu@latest --tool claude');

    for (const target of BREU_TOOL_TARGETS) {
      const preset = BREU_TARGET_PRESETS[target];
      assert.ok(preset, `Missing preset for ${target}`);
      assert.ok(BREU_CLI_TOOL_ORDER.includes(preset.cliToolId));
    }
  });
});

describe('breuCli/buildBreuCliCommand', () => {
  it('distinguishes --tools all (all 7), --all (detected), single, multi, and interactive modes', () => {
    const single = buildBreuCliCommand({
      selectedTools: ['claude'],
      runner: 'npx',
      scope: 'global',
      symlink: false,
      dryRun: false,
      listOnly: false,
    });
    assert.equal(single.command, 'npx @pedroab0/breu@latest --tool claude');
    assert.equal(single.mode, 'copy');
    assert.equal(single.globalInstallCommand, null);
    assert.equal(single.outputs[0].path.en, '~/.claude/themes/breu.json');

    const allSeven = buildBreuCliCommand({
      selectedTools: BREU_CLI_TOOL_ORDER,
      runner: 'global',
      scope: 'global',
      symlink: false,
      dryRun: false,
      listOnly: false,
    });
    assert.equal(allSeven.command, 'breu --tools all');
    assert.equal(allSeven.mode, 'copy');
    assert.equal(allSeven.globalInstallCommand, BREU_GLOBAL_INSTALL_CMD);
    assert.equal(allSeven.outputs.length, 7);
    assert.equal(allSeven.outputs[0].path.en, 'pedroab0.breu extension');
    assert.equal(allSeven.outputs[0].path.pt, 'Extensão pedroab0.breu');

    const detected = buildBreuCliCommand({
      selectedTools: BREU_CLI_TOOL_ORDER,
      detectedOnly: true,
      runner: 'npx',
      scope: 'global',
      symlink: false,
      dryRun: false,
      listOnly: false,
    });
    assert.equal(detected.command, 'npx @pedroab0/breu@latest --all');
    assert.equal(detected.mode, 'detected');

    const interactive = buildBreuCliCommand({
      selectedTools: [],
      runner: 'npx',
      scope: 'global',
      symlink: false,
      dryRun: false,
      listOnly: false,
    });
    assert.equal(interactive.command, 'npx @pedroab0/breu@latest');
    assert.equal(interactive.mode, 'interactive');
  });

  it('keeps --list + --local synchronized and scopes --symlink away from vscode-only selections', () => {
    assert.equal(canUseBreuLocalScope(['t3code'], false), false);
    assert.equal(canUseBreuLocalScope(['t3code'], true), true);
    assert.equal(canUseBreuSymlink(['vscode'], false), false);
    assert.equal(canUseBreuSymlink(['vscode', 't3code'], false), true);

    const listLocal = buildBreuCliCommand({
      selectedTools: ['claude'],
      runner: 'global',
      scope: 'local',
      symlink: true,
      dryRun: true,
      listOnly: true,
    });
    assert.equal(listLocal.command, 'breu --list --local');
    assert.equal(listLocal.mode, 'list');
    const openCodeEntry = listLocal.outputs.find((entry) => entry.toolId === 'opencode');
    assert.equal(openCodeEntry?.path.en, '.opencode/themes/breu.json');

    const vscodeOnlySymlink = buildBreuCliCommand({
      selectedTools: ['vscode'],
      runner: 'npx',
      scope: 'local',
      symlink: true,
      dryRun: false,
      listOnly: false,
    });
    assert.equal(vscodeOnlySymlink.command, 'npx @pedroab0/breu@latest --tool vscode');
    assert.equal(vscodeOnlySymlink.mode, 'copy');

    const mixedSymlink = buildBreuCliCommand({
      selectedTools: ['vscode', 'claude'],
      runner: 'npx',
      scope: 'global',
      symlink: true,
      dryRun: false,
      listOnly: false,
    });
    assert.equal(mixedSymlink.command, 'npx @pedroab0/breu@latest --tools vscode,claude --symlink');
    assert.equal(mixedSymlink.mode, 'symlink-mixed');

    const fileSymlink = buildBreuCliCommand({
      selectedTools: ['t3code', 'claude'],
      runner: 'npx',
      scope: 'global',
      symlink: true,
      dryRun: false,
      listOnly: false,
    });
    assert.equal(fileSymlink.command, 'npx @pedroab0/breu@latest --tools t3code,claude --symlink');
    assert.equal(fileSymlink.mode, 'symlink');
  });
});
