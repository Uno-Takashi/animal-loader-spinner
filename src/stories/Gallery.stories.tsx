import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties, MouseEvent } from "react";
import { SELECT_STORY } from "storybook/internal/core-events";
import { addons, useArgs } from "storybook/preview-api";
import { AnimalSpinner, SPECIES } from "../registry/all.js";
import { useCatalog } from "./catalog.js";
import { speciesDocsId } from "./speciesDocs.js";
import { speciesTexts } from "./speciesTexts.js";
import { DARK, LIGHT, paint } from "./theme.js";

// Lays out every available species in color and mono, a page at a time: all of them moving at once are too
// much for a browser. It is built from the species metadata (SPECIES), so it grows automatically when a
// species is added.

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

const PAGES: CSSProperties = {
  gridColumn: "1 / -1",
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  fontSize: 14,
};

interface GalleryProps {
  size: number;
  speedMultiplier: number;
  /** The first is 1. One past the end shows the last. */
  page: number;
  perPage: number;
  onPage?: (page: number) => void;
  /** Opens the page of a species without loading the catalog again, which following the link does. */
  onOpen?: (docsId: string) => void;
}

function Gallery({ size, speedMultiplier, page: asked, perPage, onPage, onOpen }: GalleryProps) {
  const { locale, page: colors, t } = useCatalog();
  const line = `1px solid ${colors.line}`;
  const length = Math.max(1, Math.floor(perPage) || 1);
  const last = Math.ceil(SPECIES.length / length);
  const page = Math.min(last, Math.max(1, Math.floor(asked) || 1));
  const from = (page - 1) * length;
  const shown = SPECIES.slice(from, from + length);

  const open = (event: MouseEvent, docsId: string) => {
    // With a modifier the browser opens the link in a new tab or window
    if (!onOpen || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onOpen(docsId);
  };
  const button = (to: number, text: string | number) => (
    <button
      key={text}
      type="button"
      disabled={to < 1 || to > last}
      aria-current={to === page ? "page" : undefined}
      onClick={() => onPage?.(to)}
      style={{
        ...paint(colors),
        ...(to === page && { background: colors.color, color: colors.background }),
        border: line,
        borderRadius: 6,
        padding: "6px 12px",
        font: "inherit",
        cursor: "pointer",
        opacity: to < 1 || to > last ? 0.4 : 1,
      }}
    >
      {text}
    </button>
  );
  const pages = last > 1 && (
    <>
      {button(page - 1, t.previousPage)}
      {Array.from({ length: last }, (_, i) => button(i + 1, i + 1))}
      {button(page + 1, t.nextPage)}
      <span>
        {from + 1}–{from + shown.length} / {SPECIES.length}
      </span>
    </>
  );

  return (
    <div style={{ ...GRID, ...paint(colors), minHeight: "100vh", boxSizing: "border-box" }}>
      {pages && (
        <nav aria-label={t.pages} style={PAGES}>
          {pages}
        </nav>
      )}
      {shown
        .map((species) => ({ species, texts: speciesTexts(locale, species) }))
        .map(({ species, texts }) => (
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
              <h2 style={{ margin: 0, fontSize: 16 }}>
                <a
                  href={`./?path=/docs/${speciesDocsId(species)}&globals=locale:${locale}`}
                  target="_top"
                  onClick={(event) => open(event, speciesDocsId(species))}
                  style={{ color: "inherit", textUnderlineOffset: 3 }}
                >
                  {texts.name}
                </a>
              </h2>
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
        ))}
      {/* Not a second landmark of the same name */}
      {pages && <div style={PAGES}>{pages}</div>}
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
    page: { control: { type: "number", min: 1 } },
    perPage: { control: { type: "number", min: 1 } },
    onPage: { table: { disable: true } },
    onOpen: { table: { disable: true } },
  },
  args: { size: 120, speedMultiplier: 1, page: 1, perPage: 30 },
  // The page is an arg, so that it is in the URL and in the controls.
  render: function Render(args) {
    const [, updateArgs] = useArgs<GalleryProps>();
    const onPage = (page: number) => {
      updateArgs({ page });
      window.scrollTo(0, 0);
    };
    const onOpen = (storyId: string) =>
      addons.getChannel().emit(SELECT_STORY, { storyId, viewMode: "docs" });
    return <Gallery {...args} onPage={onPage} onOpen={onOpen} />;
  },
} satisfies Meta<typeof Gallery>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllSpecies: Story = {};

export const Small: Story = { args: { size: 24 } };
