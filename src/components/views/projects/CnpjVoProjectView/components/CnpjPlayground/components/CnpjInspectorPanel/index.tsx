import { CNPJ } from '@/lib/cnpj';
import type { CnpjInspectorPanelProps } from './types';

export function CnpjInspectorPanel({ lang, vo }: CnpjInspectorPanelProps) {
  const rows = [
    {
      method: 'vo.isValid()',
      value: String(vo.isValid()),
      valueClass: vo.isValid() ? 'font-medium text-syn-green' : 'font-medium text-syn-red',
    },
    { method: 'vo.getType()', value: `'${vo.getType()}'`, valueClass: 'text-syn-yellow' },
    { method: 'vo.getValue()', value: `'${vo.getValue()}'`, valueClass: 'tnum truncate text-ink' },
    {
      method: 'vo.getFormatted()',
      value: `'${vo.getFormatted()}'`,
      valueClass: 'tnum truncate text-syn-green',
    },
    { method: 'CNPJ.is(vo)', value: String(CNPJ.is(vo)), valueClass: 'text-syn-purple' },
  ];

  return (
    <div className="space-y-3 bg-panel p-4 lg:col-span-6">
      <div className="flex items-center justify-between font-mono text-[11px]">
        <span className="text-ink-secondary">
          {lang === 'en' ? 'Immutable VO method outputs' : 'Saída real do VO imutável'}
        </span>
        <span className="text-ink-dim">Object.isFrozen(vo): {String(Object.isFrozen(vo))}</span>
      </div>

      <dl className="divide-y divide-hairline-subtle rounded-[var(--radius-control)] border border-hairline bg-canvas font-mono text-xs">
        {rows.map((row) => (
          <div key={row.method} className="flex items-center justify-between gap-3 px-3 py-2">
            <dt className="text-syn-cyan">{row.method}</dt>
            <dd className={row.valueClass}>{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
