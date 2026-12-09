'use client';

import { PROFILE } from '@/data/workspace';
import { useMaceioClock } from '@/hooks/useMaceioClock';
import type { MaceioClockBadgeProps } from './types';

export function MaceioClockBadge({ lang }: MaceioClockBadgeProps) {
  const clock = useMaceioClock();

  return (
    <span
      className="tnum inline-flex items-center gap-1.5 text-ink-muted"
      title={
        lang === 'en'
          ? 'Local time in Maceió, Brazil (UTC-3)'
          : 'Horário local em Maceió, Brasil (UTC-3)'
      }
    >
      <span>{PROFILE.locationShort}</span>
      {clock && (
        <>
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              clock.isWorkingHours ? 'bg-syn-green' : 'bg-ink-dim'
            }`}
            aria-hidden="true"
          />
          <span className="text-ink-secondary">{clock.timeLabel}</span>
        </>
      )}
    </span>
  );
}
