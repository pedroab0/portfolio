import { CNPJ } from 'cnpj-vo';
import type { TerminalExecutionResult } from './types';

const ALPHA_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
const ALPHA_LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';

/** Appends the unique two-digit check pair that makes `base12` a valid CNPJ per `cnpj-vo`. */
function completeWithCheckDigits(base12: string): string {
  for (let d = 0; d < 100; d += 1) {
    const candidate = `${base12}${String(d).padStart(2, '0')}`;
    if (CNPJ.isValid(candidate)) return CNPJ.create(candidate).getFormatted();
  }
  throw new Error(`No valid check digits found for CNPJ base ${base12}`);
}

/**
 * Generates a valid Brazilian CNPJ using only the public `cnpj-vo` API.
 *
 * Draws a random 8-character root plus the `0001` branch and lets `CNPJ.isValid` pick the
 * check digits, covering classic numeric and 2026 alphanumeric CNPJs.
 */
export function generateValidCnpj(alphanumeric = false): string {
  if (alphanumeric) {
    let base = ALPHA_LETTERS[Math.floor(Math.random() * ALPHA_LETTERS.length)];
    for (let i = 1; i < 8; i += 1) {
      base += ALPHA_CHARS[Math.floor(Math.random() * ALPHA_CHARS.length)];
    }
    return completeWithCheckDigits(`${base}0001`);
  }

  let base = '';
  for (let i = 0; i < 8; i += 1) {
    base += String(Math.floor(Math.random() * 10));
  }
  return completeWithCheckDigits(`${base}0001`);
}

/** Executes the terminal `cnpj` subcommand (`--gen`, `--alpha`, or validation). */
export function runCnpjCommand(args: string[], isEn: boolean): TerminalExecutionResult {
  const lowerArgs = args.map((a) => a.toLowerCase());
  const flag = lowerArgs[0];
  if (!flag || flag === '--gen' || flag === 'gen' || flag === '--alpha') {
    const isAlpha = flag === '--alpha' || lowerArgs.includes('--alpha');
    const generated = generateValidCnpj(isAlpha);
    const kindLabel = isAlpha
      ? isEn
        ? 'alphanumeric'
        : 'alfanumérico'
      : isEn
        ? 'numeric'
        : 'numérico';
    const validLabel = isEn ? 'valid via cnpj-vo' : 'válido via cnpj-vo';
    return {
      cue: 'success',
      lines: [{ kind: 'accent', text: `${generated} (${kindLabel}, ${validLabel})` }],
    };
  }
  if (flag === '--validate' && !args[1]) {
    return {
      lines: [
        {
          kind: 'error',
          text: isEn ? 'Usage: cnpj --validate <value>' : 'Uso: cnpj --validate <valor>',
        },
      ],
    };
  }
  const candidate = flag === '--validate' ? args[1] : args[0];
  const vo = CNPJ.create(candidate);
  const valid = vo.isValid();
  return {
    cue: valid ? 'success' : 'terminal',
    lines: [
      {
        kind: valid ? 'accent' : 'error',
        text: valid
          ? `${vo.getFormatted()} -> ${isEn ? 'VALID' : 'VÁLIDO'} (${vo.getType()})`
          : `${candidate} -> ${isEn ? 'INVALID CNPJ' : 'CNPJ INVÁLIDO'}`,
      },
    ],
  };
}
