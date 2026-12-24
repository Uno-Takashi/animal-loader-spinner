import type { ComponentType, CSSProperties } from "react";
import type { ReptileSpinnerProps, SpeciesInfo } from "../core/types.js";

// Lays out every available behavior and morph of one species. Used by the per-species stories
// and by the capture of the images and videos attached to PRs.
//
// - Behaviors: with the default morph, color and mono side by side for each behavior.
// - Morphs: with the default behavior, color for each morph (in mono, only the morphs that remove
//   the pattern look different).

const WRAP: CSSProperties = {
  display: "grid",
  gap: 16,
  padding: 16,
  width: 640,
  boxSizing: "border-box",
  background: "#ffffff",
  color: "#1f2328",
  fontFamily: "system-ui, sans-serif",
};

const ROW: CSSProperties = { display: "flex", flexWrap: "wrap", gap: 12 };

const CARD: CSSProperties = {
  display: "grid",
  justifyItems: "center",
  gap: 6,
  padding: "10px 10px 8px",
  border: "1px solid #d1d9e0",
  borderRadius: 10,
};

const DARK: CSSProperties = { background: "#0d1117", color: "#e6edf3", borderColor: "#0d1117" };

const CAPTION: CSSProperties = {
  fontSize: 11,
  lineHeight: 1.3,
  textAlign: "center",
  maxWidth: 132,
};

const HEADING: CSSProperties = { margin: 0, fontSize: 13, fontWeight: 600 };

export interface VariationsProps<Morph extends string, Behavior extends string> {
  /** The spinner to lay out. */
  Spinner: ComponentType<ReptileSpinnerProps<Morph, Behavior>>;
  /** Species metadata (the lists of behaviors and morphs). */
  info: SpeciesInfo;
  /** Which of the two to lay out. */
  show: "behaviors" | "morphs";
  /** Size of each one (px). */
  size?: number;
  /** Speed multiplier. */
  speedMultiplier?: number;
}

export function Variations<Morph extends string, Behavior extends string>({
  Spinner,
  info,
  show,
  size = 132,
  speedMultiplier,
}: VariationsProps<Morph, Behavior>) {
  if (show === "behaviors") {
    return (
      <div style={WRAP} data-variations="behaviors">
        <h3 style={HEADING}>Behaviors (behavior) — left: color, right: mono</h3>
        <div style={ROW}>
          {info.behaviors.map((behavior) => (
            <div key={behavior.id} style={{ display: "flex", gap: 4 }}>
              <div style={CARD}>
                <Spinner
                  behavior={behavior.id as Behavior}
                  size={size}
                  speedMultiplier={speedMultiplier}
                />
                <span style={CAPTION}>
                  {behavior.nameEn}
                  <br />
                  <code>{behavior.id}</code>
                </span>
              </div>
              <div style={{ ...CARD, ...DARK }}>
                <Spinner
                  behavior={behavior.id as Behavior}
                  variant="mono"
                  secondaryColor="#0d1117"
                  size={size}
                  speedMultiplier={speedMultiplier}
                />
                <span style={CAPTION}>
                  mono
                  <br />
                  <code>{behavior.id}</code>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div style={WRAP} data-variations="morphs">
      <h3 style={HEADING}>Morphs (morph)</h3>
      <div style={ROW}>
        {info.morphs.map((morph) => (
          <div key={morph.id} style={CARD}>
            <Spinner morph={morph.id as Morph} size={size} speedMultiplier={speedMultiplier} />
            <span style={CAPTION}>
              {morph.nameEn}
              <br />
              <code>{morph.id}</code>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
