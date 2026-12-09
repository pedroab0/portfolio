'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Manages a transient auto-dismissing toast notification message.
 *
 * Calling `notify` while a toast is already visible resets the dismissal timer,
 * and pending timers are cleared automatically on unmount.
 *
 * @param durationMs - Auto-dismiss delay in milliseconds (defaults to `2200`).
 * @returns Current toast `message` (or `null`) and a stable `notify` trigger.
 */
export function useToast(durationMs = 2200) {
  const [message, setMessage] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notify = useCallback(
    (nextMessage: string) => {
      if (timerRef.current !== null) {
        globalThis.clearTimeout(timerRef.current);
      }
      setMessage(nextMessage);
      timerRef.current = globalThis.setTimeout(() => {
        setMessage(null);
        timerRef.current = null;
      }, durationMs);
    },
    [durationMs]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        globalThis.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return { message, notify };
}
