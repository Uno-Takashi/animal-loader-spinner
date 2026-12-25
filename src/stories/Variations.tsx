import type { ComponentType, CSSProperties } from "react";
import type { AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";
import { useCatalog } from "./catalog.js";
import { speciesTexts } from "./speciesTexts.js";
import { DARK, FRAME_SIZE, paint } from "./theme.js";

// Lays out every available behavior and morph of one species. Used by the per-species stories
// and by the capture of the images and videos attached to PRs.
//
// - Behaviors: with the default morph, color and mono side by side for each behavior.
// - Morphs: with the default behavior, color for each morph (in mono, only the morphs that remove
//   the pattern look different).

/** Size of each spinner (px). */
const SPINNER_SIZE = 132;

const WRAP: CSSProperties = {
  display: "grid",
  gap: 16,
  padding: 16,
  width: FRAME_SIZE,
  boxSizing: "border-box",
  fontFamily: "system-ui, sans-serif",
};

const ROW: CSSProperties = { display: "flex", flexWrap: "wrap", gap: 12 };

const CARD: CSSProperties = {
  display: "grid",
  justifyItems: "center",
  gap: 6,
  padding: "10px 10px 8px",
  borderRadius: 10,
};

const CAPTION: CSSProperties = {
  fontSize: 11,
  lineHeight: 1.3,
  textAlign: "center",
  maxWidth: SPINNER_SIZE,
};

const HEADING: CSSProperties = { margin: 0, fontSize: 13, fontWeight: 600 };

export interface VariationsProps<Morph extends string, Behavior extends string> {
  /** The spinner to lay out. */
  Spinner: ComponentType<AnimalSpinnerProps<Morph, Behavior>>;
  /** Species metadata (the lists of behaviors and morphs). */
  info: SpeciesInfo;
  /** Which of the two to lay out. */
  show: "behaviors" | "morphs";
  /** Speed multiplier. */
  speedMultiplier?: number;
}

export function Variations<Morph extends string, Behavior extends string>({
  Spinner,
  info,
  show,
  speedMultiplier,
}: VariationsProps<Morph, Behavior>) {
  const { locale, page, t } = useCatalog();
  const { behaviors, morphs } = speciesTexts(locale, info);
  const wrap = { ...WRAP, ...paint(page) };
  const card = { ...CARD, border: `1px solid ${page.line}` };
  if (show === "behaviors") {
    return (
      <div style={wrap}>
        <h3 style={HEADING}>
          {t.behaviors} (behavior) · {t.color} / {t.mono}
        </h3>
        <div style={ROW}>
          {behaviors.map((behavior) => (
            <div key={behavior.id} style={{ display: "flex", gap: 4 }}>
              <div style={card}>
                <Spinner
                  behavior={behavior.id as Behavior}
                  size={SPINNER_SIZE}
                  speedMultiplier={speedMultiplier}
                />
                <span style={CAPTION}>
                  {behavior.name}
                  <br />
                  <code>{behavior.id}</code>
                </span>
              </div>
              <div style={{ ...card, ...paint(DARK) }}>
                <Spinner
                  behavior={behavior.id as Behavior}
                  variant="mono"
                  secondaryColor={DARK.background}
                  size={SPINNER_SIZE}
                  speedMultiplier={speedMultiplier}
                />
                <span style={CAPTION}>
                  {t.mono}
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
    <div style={wrap}>
      <h3 style={HEADING}>{t.morphs} (morph)</h3>
      <div style={ROW}>
        {morphs.map((morph) => (
          <div key={morph.id} style={card}>
            <Spinner
              morph={morph.id as Morph}
              size={SPINNER_SIZE}
              speedMultiplier={speedMultiplier}
            />
            <span style={CAPTION}>
              {morph.name}
              <br />
              <code>{morph.id}</code>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
