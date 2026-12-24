import type { ComponentType, CSSProperties } from "react";
import type { ReptileSpinnerProps, SpinnerVariant } from "../core/types.js";
import { DARK, FRAME_SIZE, LIGHT } from "./theme.js";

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
  { variant: "color", scheme: "light", ...LIGHT, caption: "color" },
  { variant: "color", scheme: "dark", ...DARK, caption: "color" },
  { variant: "mono", scheme: "light", ...LIGHT, caption: "mono" },
  { variant: "mono", scheme: "dark", ...DARK, caption: "mono" },
];

/** Size of each spinner (px): the square a species has to stay inside in each panel. */
const SPINNER_SIZE = 240;

const GRID: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  width: FRAME_SIZE,
  height: FRAME_SIZE,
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
  /** Speed multiplier. */
  speedMultiplier?: number;
  /** Morph. */
  morph?: Morph;
  /** Behavior. */
  behavior?: Behavior;
}

export function Showcase<Morph extends string, Behavior extends string>({
  Spinner,
  speedMultiplier,
  morph,
  behavior,
}: ShowcaseProps<Morph, Behavior>) {
  return (
    <div style={GRID}>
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
            size={SPINNER_SIZE}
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
