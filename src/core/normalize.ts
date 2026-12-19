/** 大きさの既定（px）。 */
export const DEFAULT_SIZE = 64;

const CSS_LENGTH = /^(\d*\.?\d+)(px|em|rem|%|vw|vh|vmin|vmax|ch|ex|cm|mm|in|pt|pc)$/;
const CSS_FUNCTION = /^(calc|min|max|clamp|var)\(.+\)$/;

/**
 * `size` を CSS の長さにする。数値は px。
 * 負 · 0 · 数でない値 · 単位の無い文字列は、既定の大きさにする。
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

/** `speedMultiplier` を正の有限の数にする。0 以下 · 数でない値は等倍（1）。 */
export function normalizeSpeed(speed: unknown): number {
  return typeof speed === "number" && Number.isFinite(speed) && speed > 0 ? speed : 1;
}
