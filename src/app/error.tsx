'use client';

import { RotateCcw } from 'lucide-react';

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  return (
    <div className="breu-backdrop-grid flex min-h-dvh items-center justify-center bg-canvas p-6 text-ink">
      <div className="glass-dialog w-full max-w-md space-y-4 rounded-[var(--radius-window)] p-6">
        <div className="space-y-1">
          <p className="font-mono text-xs text-syn-red">runtime.error</p>
          <h1 className="text-lg font-semibold text-ink">Unexpected workspace error</h1>
          <p className="text-sm text-ink-muted">
            {error.message || 'Something went wrong while rendering the workspace.'}
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="ui-interactive inline-flex h-9 items-center gap-2 rounded-[var(--radius-control)] border border-hairline-strong bg-panel px-3.5 text-xs font-medium text-ink hover:border-syn-cyan hover:text-syn-cyan"
        >
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>Reload workspace</span>
        </button>
      </div>
    </div>
  );
}
