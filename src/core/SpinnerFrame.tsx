import type { CSSProperties, ReactNode } from "react";
import { BASE_CSS } from "./baseCss";
import { normalizeSize, normalizeSpeed } from "./normalize";
import { paletteVars } from "./palette";
import type { Palette, ReptileSpinnerProps } from "./types";

export interface SpinnerFrameProps extends ReptileSpinnerProps {
  /** 種の識別子。`data-species` に出る。 */
  species: string;
  /** 種の CSS の接頭辞の略号（`rs-<略号>-` の `<略号>`）。モルフと行動のクラスを作るのに使う。 */
  prefix: string;
  /** 選べるモルフの識別子。最初が既定。 */
  morphs: readonly string[];
  /** 選べる行動の識別子。最初が既定。 */
  behaviors: readonly string[];
  /** 種の配色。 */
  palette: Palette;
  /** 種の CSS（クラスと keyframes）。名前には種ごとの接頭辞を付ける。 */
  css: string;
  /** 絵。`viewBox="0 0 100 100"` の中に描く SVG の要素。 */
  children: ReactNode;
}

/** 視覚的に隠し、支援技術にだけ読ませる。 */
const VISUALLY_HIDDEN: CSSProperties = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  padding: 0,
  border: 0,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
};

/** 選べる名前の中にあればそれを、無ければ最初（既定）を返す。 */
function pick(options: readonly string[], value: string | undefined): string {
  return value !== undefined && options.includes(value) ? value : (options[0] ?? "");
}

/**
 * すべてのスピナーの枠。共通の指定を受け、状態を表す要素（`role="status"`）の中に絵を置く。
 *
 * モルフと行動は、SVG に `rs-<略号>-m-<モルフ>` · `rs-<略号>-b-<行動>` のクラスとして付く。種の CSS は、
 * このクラスの下で動きや模様を切り替える。
 *
 * hooks を使わない（サーバーでの描画とブラウザでの描画が同じになり、Server Components からも使える）。
 */
export function SpinnerFrame({
  species,
  prefix,
  morphs,
  behaviors,
  palette,
  css,
  children,
  loading = true,
  size,
  variant,
  morph,
  behavior,
  color,
  secondaryColor,
  speedMultiplier,
  label = "Loading…",
  className,
  style,
  ...rest
}: SpinnerFrameProps) {
  if (!loading) return null;

  // 型で防いでいるが、実行時に知らない値が来たら既定にする。
  const resolvedVariant = variant === "mono" ? "mono" : "color";
  const resolvedMorph = pick(morphs, morph);
  const resolvedBehavior = pick(behaviors, behavior);
  const length = normalizeSize(size);
  const frameStyle = {
    display: "inline-block",
    position: "relative",
    width: length,
    height: length,
    lineHeight: 0,
    verticalAlign: "middle",
    "--rs-speed": String(normalizeSpeed(speedMultiplier)),
    ...paletteVars(palette, resolvedVariant, color, secondaryColor, resolvedMorph),
    ...style,
  } as CSSProperties;

  return (
    <span
      role="status"
      {...rest}
      className={className ? `reptiles-spinner ${className}` : "reptiles-spinner"}
      data-species={species}
      data-variant={resolvedVariant}
      data-morph={resolvedMorph}
      data-behavior={resolvedBehavior}
      style={frameStyle}
    >
      <svg
        className={`rs-svg rs-${prefix}-m-${resolvedMorph} rs-${prefix}-b-${resolvedBehavior}`}
        viewBox="0 0 100 100"
        width="100%"
        height="100%"
        aria-hidden="true"
        focusable="false"
      >
        <style dangerouslySetInnerHTML={{ __html: BASE_CSS + css }} />
        {children}
      </svg>
      <span style={VISUALLY_HIDDEN}>{label}</span>
    </span>
  );
}
