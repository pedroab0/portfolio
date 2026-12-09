'use client';

import { useId } from 'react';
import type { OptionPillGroupProps } from './types';

const ACTIVE_ACCENT = {
  pink: 'border-hairline-strong bg-tint-pink text-syn-pink',
  cyan: 'border-hairline-strong bg-tint-cyan text-syn-cyan',
} as const;

export function OptionPillGroup<T extends string>({
  label,
  options,
  selectedId,
  accent,
  compact = false,
  onSelect,
}: OptionPillGroupProps<T>) {
  const labelId = useId();
  return (
    <div role="group" aria-labelledby={labelId} className="space-y-2">
      <span id={labelId} className="block font-mono text-[11px] text-ink-dim">
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={option.id === selectedId}
            onClick={() => onSelect(option.id)}
            className={`ui-interactive rounded border font-mono ${
              compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1 text-xs'
            } ${
              option.id === selectedId
                ? ACTIVE_ACCENT[accent]
                : 'border-hairline bg-panel text-ink-muted hover:text-ink'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
