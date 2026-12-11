'use client';

import type { SegmentedControlProps } from './types';

export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex gap-0.5 rounded-[var(--radius-control)] border border-hairline bg-canvas p-0.5"
    >
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className={`ui-interactive rounded px-2.5 py-1 font-mono text-xs ${
            value === option.id
              ? 'bg-panel-active text-syn-orange'
              : 'text-ink-muted hover:bg-panel-hover hover:text-ink'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
