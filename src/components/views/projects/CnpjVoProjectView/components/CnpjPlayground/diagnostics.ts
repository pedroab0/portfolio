import type { LocalizedText } from '@/types/workspace';
import type { CNPJValueObject } from 'cnpj-vo';

const CNPJ_LENGTH = 14;
const REGEX_NUMERIC_CNPJ = /^\d{14}$/;

const REPEATED_SEQUENCES = new Set(
  Array.from({ length: 10 }, (_, digit) => String(digit).repeat(CNPJ_LENGTH))
);

export function describeCnpjState(vo: CNPJValueObject): LocalizedText {
  if (vo.isEmpty()) {
    return {
      en: 'Empty Value Object (CNPJ.empty()). Safe default for optional fields.',
      pt: 'Value Object vazio (CNPJ.empty()). Padrão seguro para campos opcionais.',
    };
  }

  const normalized = vo.getValue();

  if (normalized.length < CNPJ_LENGTH) {
    return {
      en: `Incomplete input: ${normalized.length}/${CNPJ_LENGTH} characters.`,
      pt: `Entrada incompleta: ${normalized.length}/${CNPJ_LENGTH} caracteres.`,
    };
  }

  if (vo.isValid()) {
    if (vo.getType() === 'numeric') {
      return {
        en: 'Valid classic numeric CNPJ. Passed Receita Federal mod-11 check digits.',
        pt: 'CNPJ numérico clássico válido. Aprovado nos 2 dígitos verificadores (módulo 11).',
      };
    }

    return {
      en: 'Valid 2026 alphanumeric CNPJ (12 [A-Z0-9] + 2 ASCII-48 mod-11 check digits).',
      pt: 'CNPJ alfanumérico 2026 válido (12 [A-Z0-9] + 2 dígitos verificadores ASCII-48 mod-11).',
    };
  }

  if (REGEX_NUMERIC_CNPJ.test(normalized)) {
    if (REPEATED_SEQUENCES.has(normalized)) {
      return {
        en: 'Rejected repeated digit sequence (e.g. 00.000.000/0000-00).',
        pt: 'Sequência repetida rejeitada (ex: 00.000.000/0000-00).',
      };
    }

    return {
      en: 'Failed Receita Federal mod-11 check digit verification. getFormatted() returns "" to prevent invalid leaks.',
      pt: 'Falhou na verificação módulo 11 da Receita Federal. getFormatted() retorna "" para evitar vazamento de dado inválido.',
    };
  }

  return {
    en: 'Invalid 2026 alphanumeric CNPJ: failed structure or Receita Federal ASCII-48 mod-11 check digits.',
    pt: 'CNPJ alfanumérico 2026 inválido: falhou na estrutura ou nos dígitos verificadores ASCII-48 mod-11.',
  };
}
