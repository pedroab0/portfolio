import type { Lang } from '../../types/workspace.ts';
import type { TerminalExecutionResult } from './types.ts';

/**
 * Resolves playful IDE/Unix easter egg commands in the active workspace language.
 *
 * @param normalized - Lowercased, trimmed command string.
 * @param lang - Active workspace language.
 * @returns Execution result if the input matches an easter egg, otherwise `null`.
 */
export function matchEasterEgg(normalized: string, lang: Lang): TerminalExecutionResult | null {
  const isEn = lang === 'en';

  if (normalized === 'sudo hire pedro' || normalized === 'hire pedro') {
    return {
      openFile: 'contact.sh',
      silent: true,
      lines: [
        {
          kind: 'accent',
          text: isEn
            ? '[sudo] permission granted. Opening contact.sh. Let us build something great.'
            : '[sudo] permissão concedida. Abrindo contact.sh. Bora construir algo incrível.',
        },
      ],
    };
  }

  if (normalized === 'vim' || normalized === 'vi' || normalized === 'nvim') {
    return {
      lines: [
        {
          kind: 'muted',
          text: isEn
            ? 'You are now trapped in Vim. Just kidding: type :q! (or run `open overview.md`).'
            : 'Você ficou preso no Vim. Brincadeira: digite :q! (ou rode `open overview.md`).',
        },
      ],
    };
  }

  if (normalized === ':q!' || normalized === ':wq') {
    return {
      cue: 'success',
      lines: [
        {
          kind: 'accent',
          text: isEn ? 'Escaped Vim safely. Respect.' : 'Escapou do Vim com sucesso. Respeito.',
        },
      ],
    };
  }

  if (normalized.startsWith('rm -rf')) {
    return {
      lines: [
        {
          kind: 'error',
          text: isEn
            ? 'Nice try. Breu Glass OS filesystem is read-only (#000000 protected).'
            : 'Boa tentativa. O filesystem do Breu Glass OS é somente leitura (#000000 protegido).',
        },
      ],
    };
  }

  if (normalized === 'coffee' || normalized === 'cafe' || normalized === 'café') {
    return {
      lines: [
        {
          kind: 'output',
          text: isEn
            ? 'HTTP 418 I am a teapot: brewing espresso in Maceió-BR...'
            : 'HTTP 418 I am a teapot: passando um café fresco em Maceió-BR...',
        },
      ],
    };
  }

  return null;
}
