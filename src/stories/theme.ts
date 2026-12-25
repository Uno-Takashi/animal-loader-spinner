// The frame and the colors the catalog lays the spinners out on. One place, so that the per-species
// stories, the Gallery and the captures attached to PRs (scripts/capture.mjs) agree.

/**
 * Side of the capture frame (px). Kept in line with the default viewport in capture.mjs. The
 * Showcase fills the frame; the Behaviors and Morphs layouts are as wide.
 */
export const FRAME_SIZE = 640;

/** The light background, its text color and the line around a card on it. */
export const LIGHT = { background: "#ffffff", color: "#1f2328", line: "#d1d9e0" } as const;

/** The dark background, its text color and the line. Every outline has to hold on both. */
export const DARK = { background: "#0d1117", color: "#e6edf3", line: "#3d444d" } as const;

/** What a panel with these colors is painted with. */
export const paint = ({ background, color }: typeof LIGHT | typeof DARK) => ({ background, color });
