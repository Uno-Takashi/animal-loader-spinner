// The frame and the colors the catalog lays the spinners out on. One place, so that the per-species
// stories, the Gallery and the captures attached to PRs (scripts/capture.mjs) agree.

/**
 * Side of the capture frame (px). Kept in line with the default viewport in capture.mjs. The
 * Showcase fills the frame; the Behaviors and Morphs layouts are as wide.
 */
export const FRAME_SIZE = 640;

/** The light background and its text color. */
export const LIGHT = { background: "#ffffff", color: "#1f2328" } as const;

/** The dark background and its text color. Every outline has to hold on both. */
export const DARK = { background: "#0d1117", color: "#e6edf3" } as const;

/** The line around a card and between its parts, on the light background. */
export const BORDER = "1px solid #d1d9e0";
