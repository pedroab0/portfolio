'use client';

import { Check, Lock } from 'lucide-react';
import { BREU_SWATCHES, type BreuTokenId } from '@/data/workspace';
import { getContrastRatio, getWcagGrade } from '@/lib/color';
import type { BreuSwatchGridProps } from './types';
import { useCopiedHex } from './useCopiedHex';

export function BreuSwatchGrid({
  lang,
  activeToken,
  lockedToken,
  onHoverToken,
  onSelectToken,
}: BreuSwatchGridProps) {
  const { copiedHex, copyHex } = useCopiedHex();
  const bgHex = BREU_SWATCHES[0].hex;

  async function handleSwatchClick(token: BreuTokenId, hex: string) {
    onSelectToken(token);
    await copyHex(hex);
  }

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-mono text-xs font-medium text-ink-secondary">
          {lang === 'en'
            ? 'Hover to inspect syntax tokens, click to lock & copy hex'
            : 'Passe o mouse para inspecionar tokens, clique para travar e copiar hex'}
        </h2>
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <span className="tnum">WCAG vs {bgHex}</span>
          <span className="rounded border border-hairline bg-panel px-1.5 py-0.5 text-[11px] text-ink-dim">
            {lang === 'en' ? '110 rules' : '110 regras'}
          </span>
        </div>
      </div>

      <span role="status" aria-live="polite" className="sr-only">
        {copiedHex
          ? lang === 'en'
            ? `Copied ${copiedHex}`
            : `Copiado ${copiedHex}`
          : ''}
      </span>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {BREU_SWATCHES.map((swatch) => {
          const isCopied = copiedHex === swatch.hex;
          const isLocked = lockedToken === swatch.token;
          const isActive = activeToken === swatch.token;
          const ratio = getContrastRatio(swatch.hex, bgHex);
          const grade = swatch.token === '*BG' ? 'Canvas' : getWcagGrade(ratio);

          return (
            <button
              key={swatch.token}
              type="button"
              aria-pressed={isLocked}
              onMouseEnter={() => onHoverToken(swatch.token)}
              onMouseLeave={() => onHoverToken(null)}
              onFocus={() => onHoverToken(swatch.token)}
              onBlur={() => onHoverToken(null)}
              onClick={() => handleSwatchClick(swatch.token, swatch.hex)}
              className={`glass-panel ui-interactive flex flex-col gap-2 rounded-[var(--radius-panel)] p-3 text-left active:translate-y-px ${
                isActive
                  ? 'border-syn-cyan bg-panel-hover'
                  : 'hover:border-hairline-strong hover:bg-panel-hover'
              }`}
            >
              <span
                style={{ backgroundColor: `var(${swatch.varName})` }}
                className="block h-7 w-full rounded-[var(--radius-control)] border border-hairline"
                aria-hidden="true"
              />
              <div className="space-y-0.5">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-xs font-medium text-ink">{swatch.hex}</span>
                  <span className="inline-flex items-center gap-1">
                    {isLocked && <Lock className="h-3 w-3 text-syn-cyan" strokeWidth={2} aria-hidden="true" />}
                    {isCopied && <Check className="h-3.5 w-3.5 text-syn-green" strokeWidth={2} aria-hidden="true" />}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-1">
                  <p className="text-xs font-medium text-ink-secondary">{swatch.name}</p>
                  <span className="tnum font-mono text-[10px] text-ink-dim">
                    {grade} {ratio}:1
                  </span>
                </div>
                <p className="text-[11px] leading-snug text-ink-muted">{swatch.role[lang]}</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
