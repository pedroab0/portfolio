'use client';

import { useEffect, type RefObject } from 'react';

/**
 * Tracks pointer movement inside a workspace container to drive subtle optical
 * glass specular highlights on `.glass-panel` elements via CSS custom properties.
 *
 * Performs zero React re-renders, throttles via `requestAnimationFrame`, and stays
 * dormant on touch/coarse pointers or when `prefers-reduced-motion: reduce` is set.
 *
 * @param containerRef - Ref attached to the workspace root wrapper.
 */
export function useGlassSpotlight(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root || typeof window === 'undefined') return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isReduced = reducedMotionQuery.matches;
    let rafId = 0;
    let activePanel: HTMLElement | null = null;
    let pendingEvent: PointerEvent | null = null;

    const clearPanel = (panel: HTMLElement | null) => {
      if (!panel) return;
      panel.style.removeProperty('--spot-x');
      panel.style.removeProperty('--spot-y');
      panel.removeAttribute('data-spot-active');
    };

    const resetSpotlight = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      pendingEvent = null;
      clearPanel(activePanel);
      activePanel = null;
    };

    const flush = () => {
      rafId = 0;
      const e = pendingEvent;
      pendingEvent = null;
      if (!e || isReduced) return;
      const target = e.target instanceof Element ? e.target.closest<HTMLElement>('.glass-panel') : null;

      if (activePanel && activePanel !== target) {
        clearPanel(activePanel);
      }
      activePanel = target;

      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty('--spot-x', `${Math.round(e.clientX - rect.left)}px`);
      target.style.setProperty('--spot-y', `${Math.round(e.clientY - rect.top)}px`);
      target.setAttribute('data-spot-active', 'true');
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isReduced) return;
      pendingEvent = e;
      if (!rafId) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      isReduced = e.matches;
      if (isReduced) resetSpotlight();
    };

    root.addEventListener('pointermove', onPointerMove, { passive: true });
    root.addEventListener('pointerleave', resetSpotlight);
    reducedMotionQuery.addEventListener('change', onMotionChange);

    return () => {
      resetSpotlight();
      root.removeEventListener('pointermove', onPointerMove);
      root.removeEventListener('pointerleave', resetSpotlight);
      reducedMotionQuery.removeEventListener('change', onMotionChange);
    };
  }, [containerRef]);
}
