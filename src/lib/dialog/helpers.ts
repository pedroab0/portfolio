/**
 * Determines whether a pointer event occurred outside a `<dialog>` element's visual box.
 *
 * Used by the light-dismiss fallback when clicking the native `::backdrop` in browsers
 * without `HTMLDialogElement.prototype.closedBy` support (e.g., Safari).
 *
 * @param dialog - Target modal `<dialog>` element.
 * @param event - Pointer event received on the dialog.
 * @returns `true` if the pointer coordinates lie strictly outside the dialog bounding rect.
 */
export function isPointerOutsideDialog(dialog: HTMLDialogElement, event: PointerEvent): boolean {
  if (event.target !== dialog) return false;
  const rect = dialog.getBoundingClientRect();
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  );
}
