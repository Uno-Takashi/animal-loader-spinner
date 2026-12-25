import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { PANTHER_CHAMELEON_INFO, PantherChameleonSpinner } from "./panther-chameleon.js";

const meta = {
  ...speciesMeta(PANTHER_CHAMELEON_INFO),
  title: "Reptiles/PantherChameleon",
  component: PantherChameleonSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof PantherChameleonSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(PantherChameleonSpinner, PANTHER_CHAMELEON_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  PantherChameleonSpinner,
  PANTHER_CHAMELEON_INFO,
  "behaviors",
);

/** Lays out every available morph (the locales). */
export const Morphs: Story = variationsStory(
  PantherChameleonSpinner,
  PANTHER_CHAMELEON_INFO,
  "morphs",
);
