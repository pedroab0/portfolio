import type { WorkspaceToastProps } from './types';

export function WorkspaceToast({ message }: WorkspaceToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="glass-dialog fixed bottom-20 right-4 z-50 rounded-[var(--radius-control)] px-3.5 py-2 font-mono text-xs text-syn-green md:bottom-11 md:right-6"
    >
      {message}
    </div>
  );
}
