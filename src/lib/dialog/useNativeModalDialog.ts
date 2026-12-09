'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { isPointerOutsideDialog } from './helpers';

/**
 * Synchronizes a React `open` state with a native `<dialog>` element opened via `showModal()`.
 *
 * Uses ref-stabilized callbacks so parent re-renders never tear down DOM listeners or
 * re-fire `onAfterOpen` while the dialog is already open.
 */
export function useNativeModalDialog(
  dialogRef: RefObject<HTMLDialogElement | null>,
  open: boolean,
  onClose: () => void,
  onAfterOpen?: () => void
) {
  const onCloseRef = useRef(onClose);
  const onAfterOpenRef = useRef(onAfterOpen);
  onCloseRef.current = onClose;
  onAfterOpenRef.current = onAfterOpen;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
        onAfterOpenRef.current?.();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [dialogRef, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onCloseRef.current();
    };
    dialog.addEventListener('close', handleClose);

    const supportsClosedBy =
      typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype;

    if (!supportsClosedBy) {
      let pressedOutside = false;
      const resetPressed = () => {
        pressedOutside = false;
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = dialog.open && isPointerOutsideDialog(dialog, e);
      };
      const onPointerUp = (e: PointerEvent) => {
        const shouldClose = pressedOutside && dialog.open && isPointerOutsideDialog(dialog, e);
        pressedOutside = false;
        if (shouldClose) {
          dialog.close();
        }
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      dialog.addEventListener('pointercancel', resetPressed);

      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
        dialog.removeEventListener('pointercancel', resetPressed);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, [dialogRef]);
}
