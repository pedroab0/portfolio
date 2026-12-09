import type { SoundCue } from './types';

interface CueRecipe {
  freqStart: number;
  freqEnd: number;
  durationSec: number;
  gainPeak: number;
  type: OscillatorType;
}

const CUE_RECIPES: Record<SoundCue, CueRecipe> = {
  click: { freqStart: 780, freqEnd: 260, durationSec: 0.022, gainPeak: 0.035, type: 'triangle' },
  tab: { freqStart: 620, freqEnd: 340, durationSec: 0.028, gainPeak: 0.032, type: 'sine' },
  terminal: { freqStart: 520, freqEnd: 220, durationSec: 0.018, gainPeak: 0.028, type: 'triangle' },
  toggle: { freqStart: 460, freqEnd: 690, durationSec: 0.032, gainPeak: 0.034, type: 'sine' },
  success: { freqStart: 587, freqEnd: 880, durationSec: 0.055, gainPeak: 0.038, type: 'sine' },
};

let sharedContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ??
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedContext || sharedContext.state === 'closed') {
    sharedContext = new AudioCtx();
  }
  return sharedContext;
}

function scheduleCue(ctx: AudioContext, cue: SoundCue): void {
  const recipe = CUE_RECIPES[cue];
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = recipe.type;
  osc.frequency.setValueAtTime(recipe.freqStart, now);
  osc.frequency.exponentialRampToValueAtTime(recipe.freqEnd, now + recipe.durationSec);

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(recipe.freqStart * 1.4, now);
  filter.Q.setValueAtTime(1.8, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(recipe.gainPeak, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + recipe.durationSec);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.onended = () => {
    osc.disconnect();
    filter.disconnect();
    gain.disconnect();
  };

  osc.start(now);
  osc.stop(now + recipe.durationSec + 0.005);
}

/**
 * Synthesizes a subtle, low-volume tactile click using Web Audio API without external assets.
 *
 * Silently no-ops on SSR, unsupported browsers, or blocked autoplay policies.
 *
 * @param cue - Semantic interaction cue to synthesize.
 */
export function playSynthCue(cue: SoundCue): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx
        .resume()
        .then(() => {
          if (ctx.state === 'running') scheduleCue(ctx, cue);
        })
        .catch(() => {});
      return;
    }
    if (ctx.state !== 'running') return;
    scheduleCue(ctx, cue);
  } catch {
    // Ignore audio context restrictions or device errors cleanly
  }
}
