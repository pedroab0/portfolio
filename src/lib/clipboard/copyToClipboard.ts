/**
 * Copies plain text to the user's system clipboard using the Clipboard API.
 *
 * Fails gracefully by returning `false` during SSR, in non-secure contexts,
 * or when clipboard permissions are denied.
 *
 * @param text - Plain text string to write to the clipboard.
 * @returns `true` if the write succeeded, or `false` otherwise.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator === 'undefined' || typeof navigator.clipboard?.writeText !== 'function') {
    return false;
  }
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
