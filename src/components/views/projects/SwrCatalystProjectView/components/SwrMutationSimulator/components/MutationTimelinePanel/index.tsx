import type { MutationTimelinePanelProps } from './types';

const OUTCOME_COLOR = {
  'rolled-back': 'text-syn-red',
  pending: 'text-syn-yellow',
  revalidated: 'text-syn-green',
} as const;

export function MutationTimelinePanel({
  lang,
  isMutating,
  timeline,
}: MutationTimelinePanelProps) {
  return (
    <div className="flex flex-col justify-between gap-3 bg-panel p-4 lg:col-span-5">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-ink-secondary">
            {lang === 'en' ? 'Live SWR cache timeline' : 'Linha do tempo real do SWR'}
          </span>
          <span className={`font-mono ${isMutating ? 'text-syn-yellow' : 'text-syn-green'}`}>
            isMutating: {String(isMutating)}
          </span>
        </div>

        <ul aria-live="polite" className="space-y-2 font-mono text-[11px]">
          {timeline.map((event) => (
            <li
              key={event.id}
              className="rounded-[var(--radius-control)] border border-hairline-subtle bg-canvas px-2.5 py-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-syn-cyan">{event.hook}</span>
                <span className={OUTCOME_COLOR[event.outcome]}>{event.outcome}</span>
              </div>
              <p className="mt-0.5 text-ink-muted">{event.detail}</p>
            </li>
          ))}
        </ul>
      </div>

      <p className="border-t border-hairline pt-2.5 text-[11px] leading-relaxed text-ink-muted">
        {lang === 'en'
          ? 'Powered by the real swr-catalyst npm package: toggle "Simulate error (rollback)" to trigger a genuine MutationError and SWR cache rollback.'
          : 'Rodando o pacote real swr-catalyst do npm: ative "Simular erro (rollback)" para disparar um MutationError real e ver o rollback do cache SWR.'}
      </p>
    </div>
  );
}
