import { AlertTriangle } from 'lucide-react';
import type { MutationErrorAlertProps } from './types';

export function MutationErrorAlert({ error }: MutationErrorAlertProps) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 rounded-[var(--radius-control)] border border-hairline bg-tint-red px-3 py-2.5 text-xs"
    >
      <AlertTriangle
        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-syn-red"
        strokeWidth={2}
        aria-hidden="true"
      />
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-medium text-syn-red">
          <span>{error.name}</span>
          <span className="rounded bg-canvas px-1.5 py-0.5 text-[10px]">
            operation: &quot;{error.context.operation}&quot;
          </span>
          <span className="rounded bg-canvas px-1.5 py-0.5 text-[10px]">
            isNetworkError(): {String(error.isNetworkError())}
          </span>
        </div>
        <p className="text-ink-secondary">{error.getUserMessage()}</p>
      </div>
    </div>
  );
}
