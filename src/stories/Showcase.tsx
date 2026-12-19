import type { ComponentType, CSSProperties } from "react";
import type { ReptileSpinnerProps, SpinnerVariant } from "../core/types";

// 1 つのスピナーを、カラー · 白黒 × 明るい背景 · 暗い背景で並べる。
// 種ごとの story と、PR に付ける画像 · 動画の撮影（scripts/capture.mjs）が同じ構図を使う。

const CELLS: {
  variant: SpinnerVariant;
  scheme: "light" | "dark";
  background: string;
  color: string;
  caption: string;
}[] = [
  { variant: "color", scheme: "light", background: "#ffffff", color: "#1f2328", caption: "color" },
  { variant: "color", scheme: "dark", background: "#0d1117", color: "#e6edf3", caption: "color" },
  { variant: "mono", scheme: "light", background: "#ffffff", color: "#1f2328", caption: "mono" },
  { variant: "mono", scheme: "dark", background: "#0d1117", color: "#e6edf3", caption: "mono" },
];

/** 撮影の画角（px）。capture.mjs の既定と揃える。 */
export const SHOWCASE_SIZE = 640;

const GRID: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  width: SHOWCASE_SIZE,
  height: SHOWCASE_SIZE,
  boxSizing: "border-box",
};

const CAPTION: CSSProperties = {
  position: "absolute",
  left: 12,
  bottom: 10,
  font: "12px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
  opacity: 0.6,
};

export interface ShowcaseProps<Morph extends string, Behavior extends string> {
  /** 並べるスピナー。 */
  Spinner: ComponentType<ReptileSpinnerProps<Morph, Behavior>>;
  /** 1 つあたりの大きさ（px）。 */
  size?: number;
  /** 速さの倍率。 */
  speedMultiplier?: number;
  /** モルフ。 */
  morph?: Morph;
  /** 行動。 */
  behavior?: Behavior;
}

export function Showcase<Morph extends string, Behavior extends string>({
  Spinner,
  size = 240,
  speedMultiplier,
  morph,
  behavior,
}: ShowcaseProps<Morph, Behavior>) {
  return (
    <div style={GRID} data-showcase="">
      {CELLS.map((cell) => (
        <div
          key={`${cell.variant}-${cell.scheme}`}
          style={{
            position: "relative",
            display: "grid",
            placeItems: "center",
            background: cell.background,
            color: cell.color,
            // 白黒の抜きの色（Canvas）を、この領域の背景に合わせる。
            colorScheme: cell.scheme,
          }}
        >
          <Spinner
            variant={cell.variant}
            size={size}
            speedMultiplier={speedMultiplier}
            morph={morph}
            behavior={behavior}
            // 抜きの色を、塗った背景の色に合わせる（Canvas はこの背景色そのものではないため）。
            secondaryColor={cell.variant === "mono" ? cell.background : undefined}
          />
          <span style={CAPTION}>
            {cell.caption} · {cell.scheme}
          </span>
        </div>
      ))}
    </div>
  );
}
