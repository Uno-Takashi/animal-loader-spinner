import type { ArgTypes } from "@storybook/react-vite";
import type { AnimalSpinnerProps } from "../core/types.js";

/**
 * Controls for the common props. Used by every spinner's stories. Their descriptions are in messages.ts,
 * in each language; .storybook/ puts them in.
 */
export const spinnerArgTypes = {
  loading: {
    control: "boolean",
    table: { defaultValue: { summary: "true" } },
  },
  size: {
    control: { type: "range", min: 16, max: 256, step: 4 },
    table: { defaultValue: { summary: "64" } },
  },
  variant: {
    control: "inline-radio",
    options: ["color", "mono"],
    table: { defaultValue: { summary: "color" } },
  },
  color: {
    control: "color",
  },
  secondaryColor: {
    control: "color",
  },
  speedMultiplier: {
    control: { type: "range", min: 0.25, max: 3, step: 0.25 },
    table: { defaultValue: { summary: "1" } },
  },
  label: {
    control: "text",
    table: { defaultValue: { summary: "Loading…" } },
  },
} satisfies ArgTypes<AnimalSpinnerProps>;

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
} satisfies AnimalSpinnerProps;
