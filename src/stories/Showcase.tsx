import type { ComponentType, CSSProperties } from "react";
import type { ReptileSpinnerProps, SpinnerVariant } from "../core/types.js";

// Lays out one spinner in color and mono on light and dark backgrounds.
// The per-species stories and the capture of the images and videos attached to PRs
// (scripts/capture.mjs) use the same layout.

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

/** Capture frame size (px). Kept in line with the default in capture.mjs. */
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
  /** The spinner to lay out. */
  Spinner: ComponentType<ReptileSpinnerProps<Morph, Behavior>>;
  /** Size of each one (px). */
  size?: number;
  /** Speed multiplier. */
  speedMultiplier?: number;
  /** Morph. */
  morph?: Morph;
  /** Behavior. */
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
            // Match the mono cut-out color (Canvas) to the background of this cell.
            colorScheme: cell.scheme,
          }}
        >
          <Spinner
            variant={cell.variant}
            size={size}
            speedMultiplier={speedMultiplier}
            morph={morph}
            behavior={behavior}
            // Match the cut-out color to the painted background (Canvas is not exactly this
            // background color).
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
