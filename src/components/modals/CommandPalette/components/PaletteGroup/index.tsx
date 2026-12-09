'use client';

import { useId } from 'react';
import { PaletteItemIcon } from './components';
import type { PaletteGroupProps } from './types';

export function PaletteGroup({
  label,
  items,
  startIndex,
  activeIndex,
  isMonoTitle = false,
  onHoverIndex,
}: PaletteGroupProps) {
  const headingId = useId();
  if (items.length === 0) return null;

  return (
    <div role="group" aria-labelledby={headingId} className="mb-2 last:mb-0">
      <div id={headingId} className="px-2.5 py-1.5 text-xs font-medium text-ink-muted">
        {label}
      </div>
      <div className="space-y-0.5">
        {items.map((item, localIdx) => {
          const idx = startIndex + localIdx;
          const isActive = idx === activeIndex;
          return (
            <div
              key={item.id}
              id={`palette-opt-${item.id}`}
              role="option"
              aria-selected={isActive}
              data-palette-active={isActive || undefined}
              onMouseEnter={() => onHoverIndex(idx)}
              onClick={item.run}
              className={`ui-interactive flex w-full cursor-pointer items-center gap-3 rounded-[var(--radius-control)] px-2.5 py-2 text-left ${
                isActive ? 'bg-panel-active text-ink' : 'text-ink-secondary hover:bg-panel-hover'
              }`}
            >
              <PaletteItemIcon item={item} />
              <span className="min-w-0 flex-1">
                <span
                  className={`block truncate font-medium text-ink ${
                    isMonoTitle ? 'font-mono text-xs' : 'text-sm'
                  }`}
                >
                  {item.title}
                </span>
                <span className="block truncate text-xs text-ink-muted">{item.subtitle}</span>
              </span>
              {item.shortcut && (
                <kbd className="rounded border border-hairline bg-canvas px-1.5 py-0.5 font-mono text-[11px] text-ink-muted">
                  {item.shortcut}
                </kbd>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
