/**
 * @fileoverview CNPJ Factory Function: fromUnknown
 * @module lib/cnpj/factory/fromUnknown
 */

import type { CNPJ as CNPJValueObject } from '../types';
import { createCNPJ } from './createCNPJ';
import { emptyCNPJ } from './emptyCNPJ';
import { isCNPJ } from './isCNPJ';

/**
 * Safely deserializes an unknown value into a branded CNPJ Value Object.
 * Returns `emptyCNPJ()` for non-primitive objects (including `Object.create(null)`).
 */
export function fromUnknown(value: unknown): CNPJValueObject {
  if (isCNPJ(value)) return value;
  if (typeof value === 'string' || typeof value === 'number') {
    return createCNPJ(String(value));
  }
  return emptyCNPJ();
}
