/**
 * @fileoverview CNPJ Factory Helper: validateAlphanumeric
 * @module lib/cnpj/factory/helpers/validateAlphanumeric
 */

import { CNPJ_LENGTH, REGEX_ALPHANUMERIC_12, REGEX_TWO_DIGITS } from '../../constants';
import { computeCnpjCheckDigits } from './validateNumericCNPJ';

/**
 * Validates a 2026 alphanumeric CNPJ: 12 `[A-Z0-9]` characters + 2 numeric check
 * digits verified with Receita Federal's ASCII-48 weighted modulo-11 algorithm.
 */
export function validateAlphanumericPattern(cnpj: string): boolean {
  if (cnpj.length !== CNPJ_LENGTH) return false;

  const first12 = cnpj.slice(0, 12);
  if (!REGEX_ALPHANUMERIC_12.test(first12) || /^0{12}$/.test(first12)) return false;

  const last2 = cnpj.slice(12);
  if (!REGEX_TWO_DIGITS.test(last2)) return false;

  const [d1, d2] = computeCnpjCheckDigits(first12);
  return Number(last2[0]) === d1 && Number(last2[1]) === d2;
}
