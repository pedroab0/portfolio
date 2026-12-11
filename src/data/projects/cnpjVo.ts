import type { LocalizedText } from '@/types/workspace';
import type { CnpjBenchmarkRow, CnpjSamplePreset, CnpjSnippetTab } from './types';

export const CNPJ_BENCHMARKS: CnpjBenchmarkRow[] = [
  { label: 'CNPJ.isValid() alphanumeric', timeMs: '~114 ms', ops: '4.37M ops/sec', pct: 100 },
  { label: 'CNPJ.create() alphanumeric VO', timeMs: '~130 ms', ops: '3.84M ops/sec', pct: 88 },
  { label: 'CNPJ.isValid() numeric (mod-11)', timeMs: '~406 ms', ops: '1.23M ops/sec', pct: 28 },
  { label: 'CNPJ.create() numeric VO', timeMs: '~419 ms', ops: '1.19M ops/sec', pct: 27 },
  { label: 'Zod Schema + Transform', timeMs: '~1363 ms', ops: '366k ops/sec', pct: 9 },
];

export const CNPJ_SAMPLE_PRESETS: CnpjSamplePreset[] = [
  {
    label: { en: 'Valid numeric', pt: 'Numérico válido' },
    value: '11.222.333/0001-81',
    tone: 'green',
  },
  {
    label: { en: '2026 alphanumeric', pt: 'Alfanumérico 2026' },
    value: '12.ABC.345/01DE-35',
    tone: 'cyan',
  },
  {
    label: { en: 'Invalid check digit', pt: 'DV inválido' },
    value: '11.222.333/0001-00',
    tone: 'red',
  },
  {
    label: { en: 'Repeated sequence', pt: 'Sequência repetida' },
    value: '00.000.000/0000-00',
    tone: 'red',
  },
];

export const CNPJ_SNIPPETS: Record<CnpjSnippetTab, string> = {
  vo: `import { CNPJ } from 'cnpj-vo';

// Classic 14-digit numeric CNPJ (Receita Federal mod-11)
const numeric = CNPJ.create('11.222.333/0001-81');
numeric.isValid();      // true
numeric.getType();      // 'numeric'
numeric.getValue();     // '11222333000181'

// New 2026 alphanumeric CNPJ (Receita Federal NT 49/2024 ASCII-48 mod-11)
const alpha = CNPJ.create('12.ABC.345/01DE-35');
alpha.getType();        // 'alphanumeric'
alpha.getFormatted();   // '12.ABC.345/01DE-35'

// Safe deserialization & value equality
const fromStorage = CNPJ.fromUnknown(localStorage.getItem('cnpj'));
numeric.equals(fromStorage);`,
  react: `import { useState } from 'react';
import { CNPJ } from 'cnpj-vo';

export function CompanyTaxIdInput() {
  const [raw, setRaw] = useState('');

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    // Progressive masking for both numeric & alphanumeric input
    setRaw(CNPJ.maskInput(e.target.value));
  }

  const vo = CNPJ.create(raw);

  return (
    <input
      value={raw}
      onChange={handleChange}
      aria-invalid={!vo.isEmpty() && !vo.isValid()}
      placeholder="00.000.000/0001-00 or 12.ABC.345/01DE-35"
    />
  );
}`,
  utils: `// Only the string helpers, tree-shakeable (no Value Object, no zod)
import { format, isFormatted, maskInput, normalize } from 'cnpj-vo/utils';

maskInput('11222333000181');        // '11.222.333/0001-81' (progressive while typing)
format('12ABC34501DE35');           // '12.ABC.345/01DE-35'
isFormatted('11.222.333/0001-81');  // true
normalize('11.222.333/0001-81');    // '11222333000181'`,
  zod: `import { z } from 'zod';
import { cnpjTransformSchema } from 'cnpj-vo/zod'; // optional peer: npm install zod

// Pre-flight string check avoids VO instantiation on invalid input
const registerCompanySchema = z.object({
  name: z.string().min(3),
  cnpj: cnpjTransformSchema('Invalid CNPJ'),
  optionalBranchCnpj: cnpjTransformSchema('Invalid CNPJ', {
    notRequired: true, // "" / null / undefined -> CNPJ.empty()
  }),
});

const parsed = registerCompanySchema.parse({
  name: 'Acme Ltda',
  cnpj: '11.222.333/0001-81',
  optionalBranchCnpj: '',
});
parsed.cnpj.getValue();             // '11222333000181'
parsed.optionalBranchCnpj.isEmpty(); // true`,
};

export const CNPJ_DESIGN_PILLARS: Array<{
  tag: string;
  title: LocalizedText;
  body: LocalizedText;
}> = [
  {
    tag: 'DDD',
    title: { en: 'Self-validating Value Object', pt: 'Value Object auto-validável' },
    body: {
      en: 'Replaces fragile raw strings with an immutable VO. Invalid instances return "" from getFormatted() so broken IDs never leak into UI tables or DBs.',
      pt: 'Substitui strings frágeis por um VO imutável. Instâncias inválidas retornam "" em getFormatted() para evitar vazamento de dados corrompidos.',
    },
  },
  {
    tag: 'Closure',
    title: { en: 'Closure factories over classes', pt: 'Closure factories no lugar de classes' },
    body: {
      en: 'State lives in private closure scope with Object.freeze(), preventing prototype pollution, eliminating class boilerplate, and ensuring true encapsulation.',
      pt: 'O estado fica encapsulado em closure com Object.freeze(), bloqueando prototype pollution, reduzindo bundle e garantindo encapsulamento real.',
    },
  },
  {
    tag: '2026',
    title: { en: 'Numeric + Alphanumeric ready', pt: 'Pronto para o CNPJ 2026' },
    body: {
      en: 'Enforces Receita Federal mod-11 check digits on numeric and 2026 alphanumeric CNPJs (ASCII-48).',
      pt: 'Aplica módulo 11 da Receita Federal em CNPJs numéricos e alfanuméricos 2026 (ASCII-48).',
    },
  },
];
