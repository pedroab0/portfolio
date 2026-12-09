/**
 * @fileoverview CNPJ Regular Expression Constants
 * @module lib/cnpj/constants
 */

/** Matches exactly 14 numeric digits. */
export const REGEX_NUMERIC_CNPJ = /^\d{14}$/;

/** Matches 12 uppercase alphanumeric characters for the base of a 2026 CNPJ. */
export const REGEX_ALPHANUMERIC_12 = /^[A-Z0-9]{12}$/;

/** Matches exactly 2 numeric check digits. */
export const REGEX_TWO_DIGITS = /^\d{2}$/;

/** Captures normalized CNPJ into 5 formatting groups (`XX.XXX.XXX/XXXX-XX`). */
export const REGEX_FORMAT_GROUPS =
  /^([A-Za-z0-9]{2})([A-Za-z0-9]{3})([A-Za-z0-9]{3})([A-Za-z0-9]{4})([A-Za-z0-9]{2}).*$/;

/** Matches a fully formatted CNPJ string (`XX.XXX.XXX/XXXX-XX`). */
export const REGEX_FORMATTED_CNPJ =
  /^[A-Za-z0-9]{2}\.[A-Za-z0-9]{3}\.[A-Za-z0-9]{3}\/[A-Za-z0-9]{4}-[A-Za-z0-9]{2}$/;

/** Strips all non-alphanumeric characters (excludes underscore `_`). */
export const REGEX_NON_ALPHANUMERIC = /[^A-Za-z0-9]/g;

/** Expected length of a normalized CNPJ without punctuation. */
export const CNPJ_LENGTH = 14;

/** Discriminated format types supported by the CNPJ Value Object. */
export const CNPJ_TYPES = {
  NUMERIC: 'numeric',
  ALPHANUMERIC: 'alphanumeric',
  INVALID: 'invalid',
} as const;
