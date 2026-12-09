'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { UI_COPY } from '@/data/workspace';
import { copyToClipboard } from '@/lib/clipboard';
import type { CopyButtonProps } from './types';

export function CopyButton({ value, lang, label, ariaLabel, className = '' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const t = UI_COPY[lang];

  useEffect(() => {
    return () => {
      if (timerRef.current) globalThis.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    if (await copyToClipboard(value)) {
      setCopied(true);
      if (timerRef.current) globalThis.clearTimeout(timerRef.current);
      timerRef.current = globalThis.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, 1800);
    }
  }

  const isCompactValue = !value.includes('\n') && value.length <= 60;
  const accessibleName = ariaLabel ?? (isCompactValue ? `${label ?? t.copy}: ${value}` : (label ?? t.copy));

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={accessibleName}
        className={`ui-interactive inline-grid place-items-center rounded-[var(--radius-control)] border border-hairline bg-panel px-2.5 py-1.5 font-mono text-xs text-ink-secondary hover:border-hairline-strong hover:bg-panel-hover hover:text-ink active:translate-y-px ${className}`}
      >
        <span
          aria-hidden={copied || undefined}
          className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 ${copied ? 'invisible' : ''}`}
        >
          <Copy className="h-3.5 w-3.5 shrink-0 text-ink-muted" strokeWidth={1.65} aria-hidden="true" />
          <span>{label ?? t.copy}</span>
        </span>
        <span
          aria-hidden={!copied || undefined}
          className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 text-syn-green ${copied ? '' : 'invisible'}`}
        >
          <Check className="h-3.5 w-3.5 shrink-0 text-syn-green" strokeWidth={1.75} aria-hidden="true" />
          <span>{t.copied}</span>
        </span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? t.copied : ''}
      </span>
    </>
  );
}
