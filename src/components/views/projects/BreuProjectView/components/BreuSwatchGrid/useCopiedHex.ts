'use client';

import { useEffect, useRef, useState } from 'react';
import { copyToClipboard } from '@/lib/clipboard';

export function useCopiedHex(durationMs = 1500) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) globalThis.clearTimeout(timerRef.current);
    };
  }, []);

  async function copyHex(hex: string) {
    if (await copyToClipboard(hex)) {
      setCopiedHex(hex);
      if (timerRef.current) globalThis.clearTimeout(timerRef.current);
      timerRef.current = globalThis.setTimeout(() => {
        setCopiedHex(null);
        timerRef.current = null;
      }, durationMs);
    }
  }

  return { copiedHex, copyHex };
}
