import { flushSync } from 'react-dom';

type ViewTransitionLike = {
  ready?: Promise<void>;
  finished?: Promise<void>;
  updateCallbackDone?: Promise<void>;
};

type DocumentWithTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionLike;
};

/**
 * Wraps a React state update in a native same-document View Transition when supported.
 *
 * Falls back immediately to a synchronous update on unsupported browsers, hidden tabs,
 * or when the user prefers reduced motion, and swallows aborted-transition rejections.
 */
export function runViewTransition(update: () => void): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    update();
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const doc = document as DocumentWithTransition;

  if (
    prefersReduced ||
    document.visibilityState === 'hidden' ||
    typeof doc.startViewTransition !== 'function'
  ) {
    update();
    return;
  }

  try {
    const transition = doc.startViewTransition(() => {
      flushSync(update);
    });
    transition?.ready?.catch(() => {});
    transition?.finished?.catch(() => {});
    transition?.updateCallbackDone?.catch(() => {});
  } catch {
    update();
  }
}
