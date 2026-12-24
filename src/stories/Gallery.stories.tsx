import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { SPECIES } from "../species.js";
import { ReptileSpinner } from "../spinners/ReptileSpinner.js";
import { BORDER, DARK, LIGHT } from "./theme.js";

// Lays out every available species in color and mono. It is built from the species metadata
// (SPECIES), so it grows automatically when a species is added.

const GRID: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
  gap: 20,
  padding: 24,
  fontFamily: "system-ui, sans-serif",
  color: LIGHT.color,
};

const CARD: CSSProperties = {
  border: BORDER,
  borderRadius: 12,
  overflow: "hidden",
  background: LIGHT.background,
};

const PAIR: CSSProperties = { display: "grid", gridTemplateColumns: "1fr 1fr" };

const CELL: CSSProperties = { display: "grid", placeItems: "center", padding: 16 };

function Gallery({ size, speedMultiplier }: { size: number; speedMultiplier: number }) {
  return (
    <div style={GRID}>
      {SPECIES.map((species) => (
        <section key={species.id} style={CARD}>
          <div style={PAIR}>
            <div style={{ ...CELL, background: LIGHT.background }}>
              <ReptileSpinner species={species.id} size={size} speedMultiplier={speedMultiplier} />
            </div>
            <div style={{ ...CELL, ...DARK }}>
              <ReptileSpinner
                species={species.id}
                variant="mono"
                secondaryColor={DARK.background}
                size={size}
                speedMultiplier={speedMultiplier}
              />
            </div>
          </div>
          <div style={{ padding: "12px 16px 16px", borderTop: BORDER }}>
            <h3 style={{ margin: 0, fontSize: 16 }}>{species.nameEn}</h3>
            <p style={{ margin: "2px 0 8px", fontSize: 12, opacity: 0.7 }}>
              {species.nameJa} · <i>{species.scientificName}</i>
            </p>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6 }}>
              {species.behaviors[0].descriptionEn}
            </p>
            <p style={{ margin: "8px 0 0", fontSize: 12, opacity: 0.75, lineHeight: 1.6 }}>
              Behaviors {species.behaviors.length}:{" "}
              {species.behaviors.map((b) => b.nameEn).join(" / ")}
              <br />
              Morphs {species.morphs.length}: {species.morphs.map((m) => m.nameEn).join(" / ")}
            </p>
          </div>
        </section>
      ))}
    </div>
  );
}

const meta = {
  title: "Gallery",
  component: Gallery,
  parameters: { layout: "fullscreen" },
  argTypes: {
    size: { control: { type: "range", min: 16, max: 200, step: 4 } },
    speedMultiplier: { control: { type: "range", min: 0.25, max: 3, step: 0.25 } },
  },
  args: { size: 120, speedMultiplier: 1 },
} satisfies Meta<typeof Gallery>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Every species. Color on the left, mono on the right. */
export const AllSpecies: Story = {};

/** Checks whether the outline and the motion survive at small sizes (16, 24, 32 px). */
export const Small: Story = { args: { size: 24 } };
