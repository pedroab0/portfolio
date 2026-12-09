import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="breu-backdrop-grid flex min-h-dvh items-center justify-center bg-canvas p-6 text-ink">
      <div className="glass-dialog w-full max-w-md space-y-4 rounded-[var(--radius-window)] p-6">
        <div className="space-y-1">
          <p className="font-mono text-xs text-syn-orange">ENOENT 404</p>
          <h1 className="text-lg font-semibold text-ink">File not found in workspace</h1>
          <p className="text-sm text-ink-muted">
            The requested route does not exist in pedroab0/portfolio.breu.
          </p>
        </div>
        <Link
          href="/"
          className="ui-interactive inline-flex h-9 items-center rounded-[var(--radius-control)] border border-hairline-strong bg-panel px-3.5 font-mono text-xs font-medium text-ink hover:border-syn-cyan hover:text-syn-cyan"
        >
          open overview.md
        </Link>
      </div>
    </div>
  );
}
