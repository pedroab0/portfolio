import type { FileTreeProps } from './types';

export function FileTree({ lines, label }: FileTreeProps) {
  return (
    <pre
      aria-label={label}
      className="max-h-64 overflow-auto rounded-[var(--radius-control)] border border-hairline bg-canvas p-3 font-mono text-[11px] leading-relaxed text-ink-secondary"
    >
      {lines.join('\n')}
    </pre>
  );
}
