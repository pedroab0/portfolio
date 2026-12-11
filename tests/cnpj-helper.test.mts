import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { CNPJ } from 'cnpj-vo';
import { generateValidCnpj } from '../src/lib/terminal/cnpjHelper.ts';

describe('terminal/generateValidCnpj', () => {
  it('generates valid numeric CNPJs through the public cnpj-vo API', () => {
    for (let i = 0; i < 25; i += 1) {
      const generated = generateValidCnpj(false);
      assert.match(generated, /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/);
      assert.equal(CNPJ.isValid(generated), true);
    }
  });

  it('generates valid 2026 alphanumeric CNPJs', () => {
    for (let i = 0; i < 25; i += 1) {
      const generated = generateValidCnpj(true);
      assert.match(generated, /^[A-Z0-9]{2}\.[A-Z0-9]{3}\.[A-Z0-9]{3}\/[A-Z0-9]{4}-\d{2}$/);
      assert.equal(CNPJ.isValid(generated), true);
      assert.equal(CNPJ.create(generated).getType(), 'alphanumeric');
    }
  });
});
