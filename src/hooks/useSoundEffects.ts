'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { playSynthCue, type SoundCue } from '@/lib/sound';

const STORAGE_KEY = 'breu:sound-enabled';

/**
 * Manages opt-in mechanical sound feedback persisted in `localStorage`.
 *
 * Defaults to muted (`false`) for SSR safety and respectful audio UX; only emits
 * synthesized Web Audio cues after the user explicitly enables sound.
 *
 * @returns Current sound state, toggle callback, and memoized cue player.
 */
export function useSoundEffects() {
  const [enabled, setEnabled] = useState(false);
  const enabledRef = useRef(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === '1') {
        enabledRef.current = true;
        setEnabled(true);
      }
    } catch {
      // Ignore storage access failures in private browsing modes
    }
  }, []);

  const toggleSound = useCallback(() => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
    } catch {
      // Ignore storage write errors
    }
    if (next) {
      playSynthCue('toggle');
    }
  }, []);

  const playCue = useCallback((cue: SoundCue) => {
    if (!enabledRef.current) return;
    playSynthCue(cue);
  }, []);

  return { enabled, toggleSound, playCue };
}
