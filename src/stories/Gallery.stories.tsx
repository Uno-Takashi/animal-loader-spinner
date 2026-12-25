import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { AnimalSpinner, SPECIES } from "../registry/all.js";
import { useCatalog } from "./catalog.js";
import { speciesTexts } from "./speciesTexts.js";
import { DARK, LIGHT, paint } from "./theme.js";

// Lays out every available species in color and mono. It is built from the species metadata
// (SPECIES), so it grows automatically when a species is added.

const GRID: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
  gap: 20,
  padding: 24,
  fontFamily: "system-ui, sans-serif",
};

const CARD: CSSProperties = {
  borderRadius: 12,
  overflow: "hidden",
};

const PAIR: CSSProperties = { display: "grid", gridTemplateColumns: "1fr 1fr" };

const CELL: CSSProperties = { display: "grid", placeItems: "center", padding: 16 };

function Gallery({ size, speedMultiplier }: { size: number; speedMultiplier: number }) {
  const { locale, page, t } = useCatalog();
  const line = `1px solid ${page.line}`;
  return (
    <div style={{ ...GRID, ...paint(page), minHeight: "100vh", boxSizing: "border-box" }}>
      {SPECIES.map((species) => ({ species, texts: speciesTexts(locale, species) })).map(
        ({ species, texts }) => (
          <section key={species.id} style={{ ...CARD, border: line }}>
            <div style={PAIR}>
              <div style={{ ...CELL, ...paint(LIGHT) }}>
                <AnimalSpinner species={species.id} size={size} speedMultiplier={speedMultiplier} />
              </div>
              <div style={{ ...CELL, ...paint(DARK) }}>
                <AnimalSpinner
                  species={species.id}
                  variant="mono"
                  secondaryColor={DARK.background}
                  size={size}
                  speedMultiplier={speedMultiplier}
                />
              </div>
            </div>
            <div style={{ padding: "12px 16px 16px", borderTop: line }}>
              <h2 style={{ margin: 0, fontSize: 16 }}>{texts.name}</h2>
              <p style={{ margin: "2px 0 8px", fontSize: 12, opacity: 0.8 }}>
                <i lang="la">{species.scientificName}</i>
              </p>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6 }}>
                {texts.behaviors[0]?.description}
              </p>
              <p style={{ margin: "8px 0 0", fontSize: 12, opacity: 0.8, lineHeight: 1.6 }}>
                {t.behaviors} {species.behaviors.length}
                {t.colon}
                {texts.behaviors.map((b) => b.name).join(" / ")}
                <br />
                {t.morphs} {species.morphs.length}
                {t.colon}
                {texts.morphs.map((m) => m.name).join(" / ")}
              </p>
            </div>
          </section>
        ),
      )}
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

export const AllSpecies: Story = {};

export const Small: Story = { args: { size: 24 } };
