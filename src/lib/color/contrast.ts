/** WCAG 2.1 conformance tier for normal body text contrast against a background. */
export type WcagGrade = 'AAA' | 'AA' | 'AA Large' | 'Fail';

const HEX_COLOR_RE = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

function hexToRgb(hex: string): [number, number, number] {
  const match = HEX_COLOR_RE.exec(hex.trim());
  if (!match) {
    throw new RangeError(`Invalid hex color: "${hex}"`);
  }
  const clean = match[1];
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean;
  const num = Number.parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function toLinearChannel(channel: number): number {
  const srgb = channel / 255;
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
}

/** Computes WCAG 2.1 relative luminance (`0` for `#000000`, `1` for `#FFFFFF`). */
export function getRelativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * toLinearChannel(r) + 0.7152 * toLinearChannel(g) + 0.0722 * toLinearChannel(b);
}

/**
 * Calculates the WCAG 2.1 contrast ratio (`1` to `21`) between two hex colors.
 *
 * Truncates to 1 decimal place (never rounds up) so borderline values like `4.46:1`
 * never falsely qualify as WCAG AA (`4.5:1`).
 *
 * @param fgHex - Foreground hex color (e.g. `#8BE9FD`).
 * @param bgHex - Background hex color (defaults to Breu `#000000`).
 * @returns Numeric contrast ratio truncated to 1 decimal place.
 */
export function getContrastRatio(fgHex: string, bgHex = '#000000'): number {
  const l1 = getRelativeLuminance(fgHex);
  const l2 = getRelativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Math.floor(((lighter + 0.05) / (darker + 0.05)) * 10) / 10;
}

/** Maps a numeric WCAG contrast ratio to its conformance grade. */
export function getWcagGrade(ratio: number): WcagGrade {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA Large';
  return 'Fail';
}
