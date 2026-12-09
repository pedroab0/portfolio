import { ArrowUpRight } from 'lucide-react';
import type { ExternalLinkButtonProps } from './types';

export function ExternalLinkButton({ href, label }: ExternalLinkButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="ui-interactive inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-control)] border border-hairline bg-panel px-3.5 font-mono text-xs text-ink-secondary hover:border-hairline-strong hover:bg-panel-hover hover:text-ink active:translate-y-px"
    >
      <span>{label}</span>
      <ArrowUpRight className="h-3.5 w-3.5 text-ink-dim" strokeWidth={1.65} aria-hidden="true" />
    </a>
  );
}
