import type { ArgTypes } from "@storybook/react-vite";
import type { ReptileSpinnerProps } from "../core/types.js";

/** Controls for the common props. Used by every spinner's stories. */
export const spinnerArgTypes = {
  loading: {
    control: "boolean",
    description: "Renders nothing when false.",
    table: { defaultValue: { summary: "true" } },
  },
  size: {
    control: { type: "range", min: 16, max: 256, step: 4 },
    description:
      "Side of the square. Numbers are px; strings are CSS lengths (a positive number with `%` or a CSS length unit other than `lh`, or a `calc()`, `min()`, `max()`, `clamp()` or `var()` expression). Anything else gives the default.",
    table: { defaultValue: { summary: "64" } },
  },
  variant: {
    control: "inline-radio",
    options: ["color", "mono"],
    description:
      "Color (the species' natural body colors) or mono (a one-color silhouette with cut-outs).",
    table: { defaultValue: { summary: "color" } },
  },
  color: {
    control: "color",
    description:
      "Mono: the drawing color (defaults to the text color). Color: replaces the main body color.",
  },
  secondaryColor: {
    control: "color",
    description:
      "Mono: the cut-out color (defaults to Canvas). Color: replaces the second color (markings and the like).",
  },
  speedMultiplier: {
    control: { type: "range", min: 0.25, max: 3, step: 0.25 },
    description: "Speed multiplier for the motion.",
    table: { defaultValue: { summary: "1" } },
  },
  label: {
    control: "text",
    description: "Label read by assistive technology.",
    table: { defaultValue: { summary: "Loading…" } },
  },
} satisfies ArgTypes<ReptileSpinnerProps>;

/**
 * Default args for the stories. The catalog shows the spinners larger than the default so they
 * are easier to see.
 */
export const spinnerArgs = {
  loading: true,
  size: 160,
  variant: "color",
  speedMultiplier: 1,
  label: "Loading…",
} satisfies ReptileSpinnerProps;
