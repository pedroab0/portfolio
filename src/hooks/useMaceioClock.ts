'use client';

import { useEffect, useState } from 'react';

/** Live local clock snapshot for Maceió, Brazil (`America/Maceio`, UTC-3). */
export interface MaceioClockState {
  timeLabel: string;
  isWorkingHours: boolean;
}

const TIME_FORMATTER = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Maceio',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const STATUS_FORMATTER = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Maceio',
  weekday: 'short',
  hour: 'numeric',
  hourCycle: 'h23',
});

function readMaceioTime(): MaceioClockState {
  const now = new Date();
  const timeLabel = TIME_FORMATTER.format(now);
  const parts = STATUS_FORMATTER.formatToParts(now);

  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? '';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const isWeekday = weekday !== 'Sat' && weekday !== 'Sun';
  const isWorkingHours = isWeekday && hour >= 9 && hour < 18;

  return { timeLabel, isWorkingHours };
}

/**
 * Provides a hydration-safe live clock in `America/Maceio` time.
 *
 * Returns `null` during SSR and first paint, refreshes every 30 seconds on the client,
 * and skips React re-renders when `timeLabel` and `isWorkingHours` are unchanged.
 */
export function useMaceioClock(): MaceioClockState | null {
  const [clock, setClock] = useState<MaceioClockState | null>(null);

  useEffect(() => {
    const sync = () => {
      const next = readMaceioTime();
      setClock((prev) =>
        prev && prev.timeLabel === next.timeLabel && prev.isWorkingHours === next.isWorkingHours
          ? prev
          : next
      );
    };
    sync();
    const id = globalThis.setInterval(sync, 30_000);
    return () => globalThis.clearInterval(id);
  }, []);

  return clock;
}
