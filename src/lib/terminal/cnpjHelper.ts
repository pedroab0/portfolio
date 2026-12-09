import { CNPJ, computeCnpjCheckDigits } from '@/lib/cnpj';
import type { TerminalExecutionResult } from './types';

const ALPHA_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
const ALPHA_LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';

/**
 * Generates a valid Brazilian CNPJ formatted and verified via the vendored `cnpj-vo` module.
 *
 * Uses Receita Federal's ASCII-48 weighted modulo-11 check-digit algorithm for both
 * classic numeric and 2026 alphanumeric CNPJs.
 */
export function generateValidCnpj(alphanumeric = false): string {
  if (alphanumeric) {
    let base = ALPHA_LETTERS[Math.floor(Math.random() * ALPHA_LETTERS.length)];
    for (let i = 1; i < 8; i += 1) {
      base += ALPHA_CHARS[Math.floor(Math.random() * ALPHA_CHARS.length)];
    }
    const base12 = `${base}0001`;
    const [d1, d2] = computeCnpjCheckDigits(base12);
    return CNPJ.create(`${base12}${d1}${d2}`).getFormatted();
  }

  let base = '';
  for (let i = 0; i < 8; i += 1) {
    base += String(Math.floor(Math.random() * 10));
  }
  const base12 = `${base}0001`;
  const [d1, d2] = computeCnpjCheckDigits(base12);
  return CNPJ.create(`${base12}${d1}${d2}`).getFormatted();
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
