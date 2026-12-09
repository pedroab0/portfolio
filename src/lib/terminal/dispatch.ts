import { matchEasterEgg } from './easterEggs.ts';
import {
  runCareerCommand,
  runHelpCommand,
  runOpenOrCatCommand,
  runStackCommand,
  runWhoamiCommand,
} from './handlers.ts';
import { runStatusCommand } from './status.ts';
import type { TerminalContext, TerminalExecutionResult } from './types.ts';

/** Signature for the injectable `cnpj` subcommand executor. */
export type CnpjCommandRunner = (args: string[], isEn: boolean) => TerminalExecutionResult;

/**
 * Pure terminal command dispatcher accepting an injectable `cnpj` runner so Node 26
 * unit tests can exercise all command branches without loading browser/vendored barrels.
 */
export function dispatchTerminalCommand(
  rawInput: string,
  ctx: TerminalContext,
  runCnpj: CnpjCommandRunner
): TerminalExecutionResult {
  const trimmed = rawInput.trim();
  if (!trimmed) return { lines: [] };

  const normalized = trimmed.replace(/\s+/g, ' ').toLowerCase();
  const isEn = ctx.lang === 'en';
  const egg = matchEasterEgg(normalized, ctx.lang);
  if (egg) {
    if (egg.openFile) ctx.openFile(egg.openFile);
    return egg;
  }

  const [rawCmd, ...args] = trimmed.split(/\s+/);
  const cmd = rawCmd.toLowerCase();

  switch (cmd) {
    case 'clear':
      ctx.clear();
      return { lines: [], shouldClear: true };
    case 'exit':
      ctx.closeTerminal();
      return { lines: [] };
    case 'neofetch':
      return { cue: 'success', lines: [{ kind: 'neofetch', text: 'neofetch' }] };
    case 'status':
      return runStatusCommand(ctx);
    case 'help':
      return runHelpCommand(isEn);
    case 'whoami':
      return runWhoamiCommand(ctx);
    case 'ls':
      return {
        lines: ctx.files.map((f) => ({
          kind: 'output',
          text: `  ${f.id.padEnd(28)} ${f.tag[ctx.lang]}`,
        })),
      };
    case 'open':
    case 'cd':
    case 'cat':
      return runOpenOrCatCommand(cmd, args, ctx);
    case 'stack':
      return runStackCommand(args, isEn);
    case 'career':
      return runCareerCommand(ctx);
    case 'cnpj':
      return runCnpj(args, isEn);
    case 'cv':
      ctx.downloadCv();
      return {
        silent: true,
        lines: [{ kind: 'accent', text: isEn ? 'Triggered CV download.' : 'Download do CV iniciado.' }],
      };
    case 'lang': {
      const next = args[0]?.toLowerCase();
      if (next !== 'en' && next !== 'pt') {
        return { lines: [{ kind: 'error', text: isEn ? 'Usage: lang en | lang pt' : 'Uso: lang en | lang pt' }] };
      }
      ctx.setLang(next);
      return { cue: 'tab', lines: [{ kind: 'accent', text: `Language -> ${next.toUpperCase()}` }] };
    }
    default:
      return {
        lines: [
          {
            kind: 'error',
            text: isEn
              ? `zsh: command not found: ${cmd} (run \`help\`)`
              : `zsh: comando não encontrado: ${cmd} (rode \`help\`)`,
          },
        ],
      };
  }
}
