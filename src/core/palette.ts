import type { Palette, SpinnerVariant } from "./types";

/** 白黒の抜きの色の既定。ページの `color-scheme` に従う背景色。CSS で上書きできる。 */
export const DEFAULT_PAPER = "var(--reptiles-spinner-paper, Canvas)";

/**
 * 配色と指定から、外側の要素に渡す CSS カスタムプロパティを作る。
 *
 * - カラー: 各トークンに種の体色を入れ、モルフの差分を重ねる。`color` は主なトークンを、
 *   `secondaryColor` は 2 つ目のトークンを置き換える。
 * - 白黒: `--rs-ink`（既定は文字色）と `--rs-paper` を置き、各トークンをそのどちらかに向ける
 *   （モルフが模様を消すなら、その割り当ても重ねる）。
 */
export function paletteVars(
  palette: Palette,
  variant: SpinnerVariant,
  color: string | undefined,
  secondaryColor: string | undefined,
  morph?: string,
): Record<string, string> {
  const vars: Record<string, string> = {};
  const overrides = morph ? palette.morphs?.[morph] : undefined;
  if (variant === "mono") {
    vars["--rs-ink"] = color ?? "currentColor";
    vars["--rs-paper"] = secondaryColor ?? DEFAULT_PAPER;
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
