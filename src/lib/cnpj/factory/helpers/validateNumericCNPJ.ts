/**
 * @fileoverview CNPJ Factory Helper: validateNumericCNPJ & shared mod-11 DV calculation
 * @module lib/cnpj/factory/helpers/validateNumericCNPJ
 */

import { CNPJ_LENGTH, REGEX_NUMERIC_CNPJ } from '../../constants';

const FIRST_FACTORS = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] as const;
const SECOND_FACTORS = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] as const;

const INVALID_SEQUENCES = new Set(
  Array.from({ length: 10 }, (_, digit) => String(digit).repeat(CNPJ_LENGTH))
);

function calcWeightedMod11(values: readonly number[], factors: readonly number[]): number {
  let sum = 0;
  for (let i = 0; i < factors.length; i += 1) {
    sum += values[i] * factors[i];
  }
  const rest = sum % 11;
  return rest < 2 ? 0 : 11 - rest;
}

/**
 * Computes the two Receita Federal modulo-11 check digits for a 12-character
 * numeric or 2026 alphanumeric CNPJ base using ASCII-48 character values
 * (NT Conjunta COCAD/SUARA/RFB nº 49/2024).
 */
export function computeCnpjCheckDigits(base12: string): [number, number] {
  const values = Array.from(base12, (ch) => ch.charCodeAt(0) - 48);
  const firstDigit = calcWeightedMod11(values, FIRST_FACTORS);
  const secondDigit = calcWeightedMod11([...values, firstDigit], SECOND_FACTORS);
  return [firstDigit, secondDigit];
}

/**
 * Validates numeric CNPJ using Receita Federal's weighted modulo-11 check digits.
 * Rejects repeated-digit sequences (`00000000000000`..`99999999999999`).
 */
export function validateNumericCNPJ(cnpj: string): boolean {
  if (
    !cnpj ||
    typeof cnpj !== 'string' ||
    cnpj.length !== CNPJ_LENGTH ||
    !REGEX_NUMERIC_CNPJ.test(cnpj) ||
    INVALID_SEQUENCES.has(cnpj)
  ) {
    return false;
  }

  const [d1, d2] = computeCnpjCheckDigits(cnpj.slice(0, 12));
  return Number(cnpj[12]) === d1 && Number(cnpj[13]) === d2;
}
