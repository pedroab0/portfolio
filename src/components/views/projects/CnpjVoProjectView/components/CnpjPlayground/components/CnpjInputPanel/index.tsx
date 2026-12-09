'use client';

import { useId } from 'react';
import { CheckCircle2, Info, XCircle } from 'lucide-react';
import { CNPJ_SAMPLE_PRESETS } from '@/data/workspace';
import type { CnpjInputPanelProps } from './types';

const PRESET_TONE = {
  green: 'hover:border-hairline-strong hover:text-syn-green',
  cyan: 'hover:border-hairline-strong hover:text-syn-cyan',
  red: 'hover:border-hairline-strong hover:text-syn-red',
} as const;

export function CnpjInputPanel({
  lang,
  rawInput,
  vo,
  reason,
  onInputChange,
  onSelectPreset,
  onClear,
}: CnpjInputPanelProps) {
  const inputId = useId();
  const statusId = useId();
  const isInvalid = !vo.isEmpty() && !vo.isValid();
  const statusTone = vo.isValid()
    ? 'bg-tint-green text-syn-green'
    : vo.isEmpty()
      ? 'bg-panel text-ink-muted'
      : 'bg-tint-red text-syn-red';

  return (
    <div className="space-y-4 bg-canvas p-4 lg:col-span-6">
      <div className="space-y-1.5">
        <label htmlFor={inputId} className="block font-mono text-[11px] text-ink-dim">
          {lang === 'en'
            ? 'Type any numeric or 2026 alphanumeric CNPJ'
            : 'Digite qualquer CNPJ numérico ou alfanumérico 2026'}
        </label>
        <div className="flex gap-2">
          <input
            id={inputId}
            type="text"
            value={rawInput}
            aria-invalid={isInvalid}
            aria-describedby={statusId}
            onChange={(e) => onInputChange(e.target.value)}
            placeholder="00.000.000/0001-00 / 12.ABC.345/01DE-35"
            className="tnum min-w-0 flex-1 rounded-[var(--radius-control)] border border-hairline bg-input px-3 py-2 font-mono text-sm text-ink placeholder:text-ink-dim"
          />
          <button
            type="button"
            onClick={onClear}
            className="ui-interactive shrink-0 rounded-[var(--radius-control)] border border-hairline bg-panel px-2.5 py-2 font-mono text-xs text-ink-muted hover:border-hairline-strong hover:text-ink"
          >
            empty()
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <span className="block font-mono text-[11px] text-ink-dim">
          {lang === 'en' ? 'Quick test cases' : 'Casos de teste rápidos'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {CNPJ_SAMPLE_PRESETS.map((preset) => (
            <button
              key={preset.value}
              type="button"
              onClick={() => onSelectPreset(preset.value)}
              className={`ui-interactive rounded border border-hairline bg-panel px-2.5 py-1 font-mono text-[11px] text-ink-secondary ${PRESET_TONE[preset.tone]}`}
            >
              {preset.label[lang]}
            </button>
          ))}
        </div>
      </div>

      <div
        id={statusId}
        role="status"
        aria-live="polite"
        className={`flex items-start gap-2.5 rounded-[var(--radius-control)] border border-hairline px-3 py-2.5 text-xs ${statusTone}`}
      >
        {vo.isValid() ? (
          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
        ) : vo.isEmpty() ? (
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
        ) : (
          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
        )}
        <p className="leading-relaxed text-ink-secondary">{reason[lang]}</p>
      </div>
    </div>
  );
}
