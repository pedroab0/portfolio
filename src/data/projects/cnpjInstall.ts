import type { CnpjModuleId } from '@/lib/cnpjInstall';
import type { LocalizedText } from '@/types/workspace';

export const CNPJ_MODULE_COPY: Record<CnpjModuleId, LocalizedText> = {
  utils: {
    en: 'String helpers: format, mask, normalize',
    pt: 'Helpers de string: formatar, mascarar, normalizar',
  },
  core: {
    en: 'The CNPJ Value Object and its factories',
    pt: 'O Value Object CNPJ e suas factories',
  },
  zod: {
    en: 'cnpjTransformSchema (needs zod)',
    pt: 'cnpjTransformSchema (requer zod)',
  },
  docs: {
    en: 'AGENTS.md usage guide for AI agents',
    pt: 'Guia AGENTS.md de uso para agentes de IA',
  },
};

export const CNPJ_IMPORT_ROWS: Array<{ path: string; contents: LocalizedText; needsZod: boolean }> = [
  {
    path: 'cnpj-vo',
    contents: { en: 'CNPJ namespace, CNPJ_TYPES and types', pt: 'Namespace CNPJ, CNPJ_TYPES e tipos' },
    needsZod: false,
  },
  {
    path: 'cnpj-vo/utils',
    contents: { en: 'Tree-shakeable string helpers only', pt: 'Apenas helpers de string, com tree-shaking' },
    needsZod: false,
  },
  {
    path: 'cnpj-vo/zod',
    contents: { en: 'cnpjTransformSchema', pt: 'cnpjTransformSchema' },
    needsZod: true,
  },
];

export const CNPJ_COMPARISON_ROWS: Array<{ label: LocalizedText; npm: LocalizedText; npx: LocalizedText }> = [
  {
    label: { en: 'Where the code lives', pt: 'Onde o código fica' },
    npm: { en: 'node_modules, compiled with types', pt: 'node_modules, compilado com tipos' },
    npx: { en: 'Your repo, as TypeScript source', pt: 'No seu repo, como fonte TypeScript' },
  },
  {
    label: { en: 'Updating', pt: 'Atualização' },
    npm: { en: 'npm update cnpj-vo', pt: 'npm update cnpj-vo' },
    npx: { en: 'npx cnpj-vo update', pt: 'npx cnpj-vo update' },
  },
  {
    label: { en: 'Customizing', pt: 'Customização' },
    npm: { en: 'Wrap it', pt: 'Envolva o pacote' },
    npx: { en: 'Edit freely, never overwritten without --force', pt: 'Edite à vontade, nunca sobrescrito sem --force' },
  },
  {
    label: { en: 'Best for', pt: 'Ideal para' },
    npm: { en: 'Most projects', pt: 'A maioria dos projetos' },
    npx: { en: 'DDD codebases owning their domain layer', pt: 'Bases DDD que querem o VO na camada de domínio' },
  },
];
