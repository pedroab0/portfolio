import { CAREER_ENTRIES } from '../../data/career/index.ts';
import { PROFILE } from '../../data/profile.ts';
import { STACK_CATEGORIES } from '../../data/stack.ts';
import { resolveFileTarget } from './autocomplete.ts';
import type { TerminalContext, TerminalExecutionResult } from './types.ts';

/** Returns the localized command reference for the `help` command. */
export function runHelpCommand(isEn: boolean): TerminalExecutionResult {
  return {
    lines: [
      {
        kind: 'accent',
        text: isEn
          ? 'Available commands (Tab autocompletes, ↑/↓ history):'
          : 'Comandos disponíveis (Tab completa, ↑/↓ histórico):',
      },
      { kind: 'output', text: '  help, whoami, ls, open <file>, cat <file>' },
      { kind: 'output', text: '  stack [query], career, cnpj [--gen|--alpha|<val>]' },
      { kind: 'output', text: '  cv, lang <en|pt>, neofetch, status, clear, exit' },
    ],
  };
}

/** Prints Pedro's localized profile, availability, and contact summary for `whoami`. */
export function runWhoamiCommand(ctx: TerminalContext): TerminalExecutionResult {
  return {
    lines: [
      { kind: 'accent', text: `${PROFILE.name} (@${PROFILE.handle}) | ${PROFILE.role[ctx.lang]}` },
      { kind: 'output', text: `${PROFILE.location[ctx.lang]} | ${PROFILE.availability[ctx.lang]}` },
      { kind: 'muted', text: `${PROFILE.email} | ${PROFILE.githubUrl}` },
    ],
  };
}

/** Executes `open`, `cd`, or `cat` against the active workspace file catalog. */
export function runOpenOrCatCommand(
  cmd: 'open' | 'cd' | 'cat',
  args: string[],
  ctx: TerminalContext
): TerminalExecutionResult {
  const isEn = ctx.lang === 'en';
  const rawArg = args.join(' ');
  const target = resolveFileTarget(rawArg, ctx.files, ctx.projects);

  if (cmd === 'cat') {
    const meta = ctx.files.find((f) => f.id === target);
    if (!meta) {
      return { lines: [{ kind: 'error', text: isEn ? 'Usage: cat <file> (try `ls`)' : 'Uso: cat <arquivo> (tente `ls`)' }] };
    }
    return {
      lines: [
        { kind: 'accent', text: `# ${meta.id} (${meta.language})` },
        { kind: 'output', text: meta.summary[ctx.lang] },
      ],
    };
  }

  if (!target) {
    return {
      lines: [
        { kind: 'error', text: isEn ? `File not found: ${rawArg || '(empty)'}` : `Arquivo não encontrado: ${rawArg || '(vazio)'}` },
      ],
    };
  }
  ctx.openFile(target);
  return { silent: true, lines: [{ kind: 'accent', text: isEn ? `Opened ${target}` : `Aberto ${target}` }] };
}

/** Lists curated `STACK_CATEGORIES` items matching an optional substring query. */
export function runStackCommand(args: string[], isEn: boolean): TerminalExecutionResult {
  const q = args.join(' ').toLowerCase();
  const matched = STACK_CATEGORIES.flatMap((c) => c.items).filter(
    (item) => !q || item.toLowerCase().includes(q)
  );
  return {
    lines: [
      {
        kind: matched.length ? 'output' : 'muted',
        text: matched.length ? matched.join(', ') : isEn ? `No stack match for "${q}"` : `Nenhum item para "${q}"`,
      },
    ],
  };
}

/** Formats verified `CAREER_ENTRIES` as aligned terminal log rows for `career`. */
export function runCareerCommand(ctx: TerminalContext): TerminalExecutionResult {
  return {
    lines: CAREER_ENTRIES.map((c) => ({
      kind: 'output',
      text: `  ${c.company.padEnd(10)} ${c.period[ctx.lang].padEnd(18)} ${c.role[ctx.lang]}`,
    })),
  };
}
