'use client';

import { CommandPill } from '@/components/ui/CommandPill';
import { CNPJ_IMPORT_ROWS } from '@/data/projects/cnpjInstall';
import type { PackageManager } from '@/lib/cnpjInstall';
import { SegmentedControl } from '../SegmentedControl';
import type { NpmInstallProps } from './types';

const MANAGERS: Array<{ id: PackageManager; label: string }> = [
  { id: 'npm', label: 'npm' },
  { id: 'pnpm', label: 'pnpm' },
  { id: 'yarn', label: 'yarn' },
  { id: 'bun', label: 'bun' },
];

export function NpmInstall({ lang, manager, command, onManagerChange }: NpmInstallProps) {
  const isEn = lang === 'en';
  return (
    <div className="space-y-4">
      <SegmentedControl
        label={isEn ? 'Package manager' : 'Gerenciador de pacotes'}
        options={MANAGERS}
        value={manager}
        onChange={onManagerChange}
      />
      <CommandPill command={command} lang={lang} iconColorClass="text-syn-orange" fullWidth />
      <table className="w-full text-left text-xs">
        <caption className="sr-only">{isEn ? 'Package entry points' : 'Entradas do pacote'}</caption>
        <thead className="text-ink-dim">
          <tr>
            <th scope="col" className="py-1.5 pr-3 font-normal">{isEn ? 'Import' : 'Import'}</th>
            <th scope="col" className="py-1.5 pr-3 font-normal">{isEn ? 'Contents' : 'Conteúdo'}</th>
            <th scope="col" className="py-1.5 font-normal">zod</th>
          </tr>
        </thead>
        <tbody>
          {CNPJ_IMPORT_ROWS.map((row) => (
            <tr key={row.path} className="border-t border-hairline">
              <th scope="row" className="py-1.5 pr-3 font-mono font-normal text-syn-orange">{row.path}</th>
              <td className="py-1.5 pr-3 text-ink-muted">{row.contents[lang]}</td>
              <td className="py-1.5 text-ink-muted">
                {row.needsZod ? (isEn ? 'required' : 'requerido') : (isEn ? 'no' : 'não')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
