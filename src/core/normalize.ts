/**
 * Default size (px).
 *
 * Exported although nothing imports it: the build writes an exported constant into the places that
 * use it and leaves an unexported one as a variable, which makes every species larger
 * (`pnpm run check:size`). It is not re-exported from the entry point.
 */
export const DEFAULT_SIZE = 64;

/**
 * A positive number followed by `%` or a CSS length unit, in any letter case. The units are those of
 * CSS Values and Units Level 4: absolute (`px`, `cm`, `mm`, `Q`, `in`, `pt`, `pc`), font-relative
 * (`em`, `ex`, `ch`, `cap`, `ic`, each also with `r` in front, and `rlh`) and viewport (`vw`, `vh`,
 * `vi`, `vb`, `vmin`, `vmax`, each also with `s`, `l` or `d` in front); and the container query
 * units of CSS Conditional Rules Level 5 (`cqw`, `cqh`, `cqi`, `cqb`, `cqmin`, `cqmax`).
 *
 * `lh` is left out: it is measured against the element's own line height, and the frame sets its
 * line height to 0, so a size in `lh` would always compute to 0.
 *
 * The list is explicit on purpose. A browser drops a declaration whose unit it does not know, which
 * would leave the frame without a size; a suffix that is not on the list gets the default instead.
 * When CSS gains a length unit, add it here and to `LENGTH_UNITS` in tests/frame.test.tsx.
 */
const CSS_LENGTH =
  /^(\d*\.?\d+)(%|px|cm|mm|q|in|pt|pc|rlh|r?(?:em|ex|ch|cap|ic)|(?:[sld]?v|cq)(?:[whib]|min|max))$/i;
const CSS_FUNCTION = /^(calc|min|max|clamp|var)\(.+\)$/i;

/**
 * Turns `size` into a CSS length. Numbers are px. A string is used as written when it is a length
 * (see `CSS_LENGTH`) or a `calc()`, `min()`, `max()`, `clamp()` or `var()` expression.
 * Negative values, 0, non-numbers, unitless strings, and strings with a suffix that is not a length
 * unit become the default size.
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
