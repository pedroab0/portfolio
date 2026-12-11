import { CNPJ_COMPARISON_ROWS } from '@/data/projects/cnpjInstall';
import type { ComparisonTableProps } from './types';

export function ComparisonTable({ lang }: ComparisonTableProps) {
  const isEn = lang === 'en';
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[480px] text-left text-xs">
        <caption className="sr-only">{isEn ? 'npm package versus copied source' : 'Pacote npm versus código copiado'}</caption>
        <thead className="text-ink-dim">
          <tr>
            <th scope="col" className="py-1.5 pr-3 font-normal" />
            <th scope="col" className="py-1.5 pr-3 font-mono font-normal">npm install</th>
            <th scope="col" className="py-1.5 font-mono font-normal">npx cnpj-vo add</th>
          </tr>
        </thead>
        <tbody>
          {CNPJ_COMPARISON_ROWS.map((row) => (
            <tr key={row.label.en} className="border-t border-hairline align-top">
              <th scope="row" className="py-1.5 pr-3 font-normal text-ink-secondary">{row.label[lang]}</th>
              <td className="py-1.5 pr-3 text-ink-muted">{row.npm[lang]}</td>
              <td className="py-1.5 text-ink-muted">{row.npx[lang]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
