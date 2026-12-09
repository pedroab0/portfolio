import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { FLAGSHIP_PROJECT_BASELINES } from '../src/data/projects/baselines.ts';
import { CAREER_ENTRIES } from '../src/data/career/index.ts';
import { buildWorkspaceFiles } from '../src/lib/workspace/buildFiles.ts';
import { autocompleteTerminalInput } from '../src/lib/terminal/autocomplete.ts';
import { dispatchTerminalCommand } from '../src/lib/terminal/dispatch.ts';
import type { TerminalContext } from '../src/lib/terminal/types.ts';
import type { DynamicProject } from '../src/types/projects.ts';
import type { FileId, Lang } from '../src/types/workspace.ts';

function createContext(overrides: Partial<TerminalContext> = {}) {
  const opened: FileId[] = [];
  const langs: Lang[] = [];
  let cvCalls = 0;
  let clearCalls = 0;
  let closeCalls = 0;

  const projects: DynamicProject[] = FLAGSHIP_PROJECT_BASELINES.map((project, idx) => ({
    ...project,
    live: {
      ...project.live,
      source: idx === 0 ? 'live' : idx === 1 ? 'partial' : 'fallback',
      downloads: idx < 2 ? { total: 1000, source: idx === 0 ? 'live' : 'partial' } : undefined,
    },
  }));
  const files = buildWorkspaceFiles(projects, CAREER_ENTRIES, 4);

  const ctx: TerminalContext = {
    lang: 'en',
    files,
    projects,
    catalogStatus: { credlySource: 'live', breuSource: 'fallback', skillsCount: 11 },
    openFile: (id) => opened.push(id),
    setLang: (l) => langs.push(l),
    downloadCv: () => {
      cvCalls += 1;
    },
    clear: () => {
      clearCalls += 1;
    },
    closeTerminal: () => {
      closeCalls += 1;
    },
    ...overrides,
  };

  return {
    ctx,
    opened,
    langs,
    getCounts: () => ({ cvCalls, clearCalls, closeCalls }),
  };
}

const stubCnpj = (args: string[]) => ({
  cue: 'success' as const,
  lines: [{ kind: 'accent' as const, text: `cnpj:${args.join(' ')}` }],
});

describe('terminal/dispatchTerminalCommand', () => {
  it('executes core navigation, locale, CV, and control commands with side effects', () => {
    const { ctx, opened, langs, getCounts } = createContext();

    assert.equal(dispatchTerminalCommand('   ', ctx, stubCnpj).lines.length, 0);

    const help = dispatchTerminalCommand('help', ctx, stubCnpj);
    assert.ok(help.lines.some((l) => l.text.includes('status')));

    const openRes = dispatchTerminalCommand('open breu', ctx, stubCnpj);
    assert.equal(openRes.silent, true);
    assert.deepEqual(opened, ['projects/breu.theme']);

    const catRes = dispatchTerminalCommand('cat overview.md', ctx, stubCnpj);
    assert.ok(catRes.lines[0].text.includes('# overview.md'));

    const missingOpen = dispatchTerminalCommand('open nonexistent', ctx, stubCnpj);
    assert.equal(missingOpen.lines[0].kind, 'error');

    const langRes = dispatchTerminalCommand('lang pt', ctx, stubCnpj);
    assert.equal(langRes.cue, 'tab');
    assert.deepEqual(langs, ['pt']);

    const badLang = dispatchTerminalCommand('lang fr', ctx, stubCnpj);
    assert.equal(badLang.lines[0].kind, 'error');

    dispatchTerminalCommand('cv', ctx, stubCnpj);
    const clearRes = dispatchTerminalCommand('clear', ctx, stubCnpj);
    dispatchTerminalCommand('exit', ctx, stubCnpj);
    assert.equal(clearRes.shouldClear, true);
    assert.deepEqual(getCounts(), { cvCalls: 1, clearCalls: 1, closeCalls: 1 });
  });

  it('reports live/partial/fallback catalog telemetry for status in EN and PT', () => {
    const { ctx } = createContext();
    const enStatus = dispatchTerminalCommand('status', ctx, stubCnpj);
    assert.equal(enStatus.cue, 'success');
    assert.ok(enStatus.lines.some((l) => l.text.includes('1 live, 1 partial, 2 fallback (4 total)')));
    assert.ok(enStatus.lines.some((l) => l.text.includes('1 live, 1 partial')));
    assert.ok(enStatus.lines.some((l) => l.text.includes('credly') && l.text.includes('live')));
    assert.ok(enStatus.lines.some((l) => l.text.includes('breu yaml') && l.text.includes('fallback')));
    assert.ok(enStatus.lines.some((l) => l.text.includes('11 entries')));

    const ptStatus = dispatchTerminalCommand('status', { ...ctx, lang: 'pt' }, stubCnpj);
    assert.ok(ptStatus.lines[0].text.includes('Status das fontes'));
    assert.ok(ptStatus.lines.some((l) => l.text.includes('11 itens')));
  });

  it('handles whoami, ls, stack, career, cnpj delegation, easter eggs, and unknown commands', () => {
    const { ctx, opened } = createContext();

    assert.ok(dispatchTerminalCommand('whoami', ctx, stubCnpj).lines[0].text.includes('pedroab0'));
    assert.equal(dispatchTerminalCommand('ls', ctx, stubCnpj).lines.length, ctx.files.length);
    assert.ok(dispatchTerminalCommand('stack react', ctx, stubCnpj).lines[0].text.includes('React'));
    assert.equal(dispatchTerminalCommand('stack zzz-none', ctx, stubCnpj).lines[0].kind, 'muted');
    assert.equal(dispatchTerminalCommand('career', ctx, stubCnpj).lines.length, CAREER_ENTRIES.length);
    assert.equal(dispatchTerminalCommand('cnpj --alpha', ctx, stubCnpj).lines[0].text, 'cnpj:--alpha');

    const egg = dispatchTerminalCommand('sudo hire pedro', ctx, stubCnpj);
    assert.equal(egg.openFile, 'contact.sh');
    assert.deepEqual(opened, ['contact.sh']);

    assert.equal(dispatchTerminalCommand('rm -rf /', ctx, stubCnpj).lines[0].kind, 'error');
    assert.equal(dispatchTerminalCommand('unknowncmd', ctx, stubCnpj).lines[0].kind, 'error');
  });

  it('autocompletes status, cnpj flags, and lang options', () => {
    const { ctx } = createContext();
    assert.equal(autocompleteTerminalInput('stat', ctx.files, ctx.projects), 'status ');
    assert.equal(autocompleteTerminalInput('cnpj --a', ctx.files, ctx.projects), 'cnpj --alpha');
    assert.equal(autocompleteTerminalInput('lang p', ctx.files, ctx.projects), 'lang pt');
  });
});
