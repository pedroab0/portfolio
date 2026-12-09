/**
 * @fileoverview CNPJ Factory Helper: createCNPJObject
 *
 * Builder helper function to construct the closure-based branded CNPJ Value Object.
 * Encapsulates properties and binds object methods to prevent modification.
 *
 * @module domain/value-objects/cnpj/factory/helpers/createCNPJObject
 */

import { REGEX_FORMAT_GROUPS } from '../../constants';
import { CNPJ as CNPJValueObject, CNPJType, CNPJ_BRAND } from '../../types';
import { isCNPJ } from '../isCNPJ';

/**
 * Creates a frozen closure-based CNPJ Value Object.
 */
export function createCNPJObject(
  value: string,
  type: CNPJType,
  valid: boolean
): CNPJValueObject {
  function getFormatted(): string {
    if (!valid || !value) return '';
    return value.replace(REGEX_FORMAT_GROUPS, '$1.$2.$3/$4-$5');
  }

  const cnpj: CNPJValueObject = {
    [CNPJ_BRAND]: true as const,
    value,
    type,
    valid,

    getValue() {
      return value;
    },

    getFormatted,

    getType() {
      return type;
    },

    isValid() {
      return valid;
    },

    isEmpty() {
      return value === '';
    },

    equals(other: CNPJValueObject) {
      return isCNPJ(other) && value === other.value;
    },

    toString() {
      return getFormatted();
    },

    toJSON() {
      return value;
    },
  };
  return Object.freeze(cnpj);
}
