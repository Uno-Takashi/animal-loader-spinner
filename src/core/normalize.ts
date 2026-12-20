/** Default size (px). */
export const DEFAULT_SIZE = 64;

const CSS_LENGTH = /^(\d*\.?\d+)(px|em|rem|%|vw|vh|vmin|vmax|ch|ex|cm|mm|in|pt|pc)$/;
const CSS_FUNCTION = /^(calc|min|max|clamp|var)\(.+\)$/;

/**
 * Turns `size` into a CSS length. Numbers are px.
 * Negative values, 0, non-numbers, and unitless strings become the default size.
 */
export function normalizeSize(size: unknown): string {
  if (typeof size === "number") {
    return Number.isFinite(size) && size > 0 ? `${size}px` : `${DEFAULT_SIZE}px`;
  }
  if (typeof size === "string") {
    const value = size.trim();
    const length = CSS_LENGTH.exec(value);
    if (length && Number(length[1]) > 0) return value;
    if (CSS_FUNCTION.test(value)) return value;
  }
  return `${DEFAULT_SIZE}px`;
}

/**
 * Turns `speedMultiplier` into a positive finite number. Values of 0 or less and non-numbers
 * become normal speed (1).
 */
export function normalizeSpeed(speed: unknown): number {
  return typeof speed === "number" && Number.isFinite(speed) && speed > 0 ? speed : 1;
}
