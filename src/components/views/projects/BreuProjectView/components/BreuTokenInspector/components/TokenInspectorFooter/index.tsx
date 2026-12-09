'use client';

import { BREU_SWATCHES } from '@/data/workspace';
import { getContrastRatio, getWcagGrade } from '@/lib/color';
import type { TokenInspectorFooterProps } from './types';

export function TokenInspectorFooter({
  lang,
  activeToken,
  lockedToken,
  onClearLock,
}: TokenInspectorFooterProps) {
  const swatch = activeToken ? (BREU_SWATCHES.find((s) => s.token === activeToken) ?? null) : null;
  const ratio = swatch ? getContrastRatio(swatch.hex, BREU_SWATCHES[0].hex) : null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline bg-chrome px-4 py-2 text-xs text-ink-muted">
      {swatch && ratio !== null ? (
        <>
          <div className="flex flex-wrap items-center gap-2 font-mono">
            <span
              style={{ backgroundColor: `var(${swatch.varName})` }}
              className="h-2.5 w-2.5 rounded-sm border border-hairline"
              aria-hidden="true"
            />
            <span className="text-ink">{swatch.token}</span>
            <span className="text-ink-secondary">{swatch.hex}</span>
            <span className="tnum text-syn-green">
              {swatch.token === '*BG' ? 'Canvas 1:1' : `WCAG ${getWcagGrade(ratio)} (${ratio}:1)`}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-ink-secondary">{swatch.role[lang]}</span>
            {lockedToken && lockedToken === activeToken && (
              <button
                type="button"
                onClick={onClearLock}
                className="ui-interactive rounded border border-hairline px-1.5 py-0.5 font-mono text-[11px] text-syn-cyan hover:border-hairline-strong"
              >
                {lang === 'en' ? 'Unlock' : 'Destravar'}
              </button>
            )}
          </div>
        </>
      ) : (
        <span>
          {lang === 'en'
            ? 'Hover or click any Breu swatch above to isolate its syntax occurrences.'
            : 'Passe o mouse ou clique em qualquer cor Breu acima para isolar seus tokens.'}
        </span>
      )}
    </div>
  );
}
