'use client';

import { ArrowUpRight, Briefcase, Code2, X } from 'lucide-react';
import type { StackCrossRefPanelProps } from './types';

export function StackCrossRefPanel({
  skill,
  lang,
  stackIndex,
  onOpenFile,
  onClose,
}: StackCrossRefPanelProps) {
  const refs = stackIndex.getReferences(skill);
  const category = stackIndex.getCategoryLabel(skill);
  const isEn = lang === 'en';

  return (
    <aside
      aria-label={isEn ? `Usage references for ${skill}` : `Referências de uso para ${skill}`}
      className="glass-panel space-y-3 rounded-[var(--radius-panel)] border-syn-cyan/40 p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-sm font-semibold text-syn-cyan">{skill}</span>
            {category && (
              <span className="rounded border border-hairline bg-canvas px-2 py-0.5 text-[11px] text-ink-muted">
                {category[lang]}
              </span>
            )}
          </div>
          <p className="text-xs text-ink-muted">
            {refs.length > 0
              ? isEn
                ? `Found in ${refs.length} verified workspace ${refs.length === 1 ? 'file' : 'files'}. Click any entry to open:`
                : `Presente em ${refs.length} ${refs.length === 1 ? 'arquivo verificado' : 'arquivos verificados'} do workspace. Clique para abrir:`
              : isEn
                ? 'Used in day-to-day production workflows alongside the core stack.'
                : 'Utilizada no fluxo diário de produção junto à stack principal.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={isEn ? 'Close references' : 'Fechar referências'}
          className="ui-interactive rounded p-1 text-ink-muted hover:bg-panel-hover hover:text-ink"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      {refs.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {refs.map((ref) => (
            <button
              key={ref.fileId}
              type="button"
              onClick={() => onOpenFile(ref.fileId)}
              className="ui-interactive inline-flex items-center gap-2 rounded-[var(--radius-control)] border border-hairline bg-canvas px-3 py-1.5 text-left text-xs hover:border-syn-cyan/60 hover:bg-panel-hover"
            >
              {ref.kind === 'project' ? (
                <Code2 className="h-3.5 w-3.5 text-syn-purple" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Briefcase className="h-3.5 w-3.5 text-syn-green" strokeWidth={1.75} aria-hidden="true" />
              )}
              <span className="font-medium text-ink">{ref.title}</span>
              <span className="font-mono text-[11px] text-ink-muted">{ref.subtitle[lang]}</span>
              <ArrowUpRight className="h-3 w-3 text-syn-cyan" strokeWidth={1.75} aria-hidden="true" />
            </button>
          ))}
        </div>
      )}
    </aside>
  );
}
