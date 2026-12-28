import type { Palette, SpinnerVariant } from "./types.js";

/**
 * Default cut-out color for mono. The background color that follows the page's `color-scheme`.
 * Can be overridden in CSS.
 *
 * Exported for the same reason as `DEFAULT_SIZE` in normalize.ts (the size of every species), not
 * because anything imports it.
 */
export const DEFAULT_PAPER = "var(--animal-loader-spinner-paper, Canvas)";

/**
 * Builds the CSS custom properties passed to the outer element from the palette and the props.
 *
 * - Color: fills each token with the species' body color and layers the morph's overrides on top.
 *   `color` replaces the primary token and `secondaryColor` replaces the secondary token.
 * - Mono: sets `--rs-ink` (the text color by default) and `--rs-paper`, and points each token at
 *   one of the two (if the morph removes the pattern, that assignment is layered on as well).
 *
 * An empty `color` or `secondaryColor` is treated as not passed, in both variants.
 */
export function paletteVars(
  palette: Palette,
  variant: SpinnerVariant,
  color: string | undefined,
  secondaryColor: string | undefined,
  morph?: string,
): Record<string, string> {
  const vars: Record<string, string> = {};
  // oxlint-disable-next-line security/detect-object-injection -- SpinnerFrame passes only names the species has
  const overrides = morph ? palette.morphs?.[morph] : undefined;
  if (variant === "mono") {
    vars["--rs-ink"] = color || "currentColor";
    vars["--rs-paper"] = secondaryColor || DEFAULT_PAPER;
    for (const [token, role] of Object.entries({ ...palette.mono, ...overrides?.mono })) {
      if (role) vars[`--rs-${token}`] = `var(--rs-${role})`;
    }
    return vars;
  }
  for (const [token, value] of Object.entries({ ...palette.color, ...overrides?.color })) {
    if (value) vars[`--rs-${token}`] = value;
  }
  if (color) vars[`--rs-${palette.primary}`] = color;
  if (secondaryColor) vars[`--rs-${palette.secondary}`] = secondaryColor;
  return vars;
}
