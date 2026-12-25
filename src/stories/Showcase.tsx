import type { ComponentType, CSSProperties } from "react";
import type { AnimalSpinnerProps, SpinnerVariant } from "../core/types.js";
import { useCatalog } from "./catalog.js";
import { DARK, FRAME_SIZE, LIGHT } from "./theme.js";

// Lays out one spinner in color and mono on light and dark backgrounds.
// The per-species stories and the capture of the images and videos attached to PRs
// (scripts/capture.mjs) use the same layout.

const CELLS: {
  variant: SpinnerVariant;
  scheme: "light" | "dark";
  background: string;
  color: string;
}[] = [
  { variant: "color", scheme: "light", ...LIGHT },
  { variant: "color", scheme: "dark", ...DARK },
  { variant: "mono", scheme: "light", ...LIGHT },
  { variant: "mono", scheme: "dark", ...DARK },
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
  font: "12px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace, sans-serif",
  opacity: 0.75,
};

export interface ShowcaseProps<Morph extends string, Behavior extends string> {
  /** The spinner to lay out. */
  Spinner: ComponentType<AnimalSpinnerProps<Morph, Behavior>>;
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
  const { t } = useCatalog();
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
            {t[cell.variant]} · {t[cell.scheme]}
          </span>
        </div>
      ))}
    </div>
  );
}
