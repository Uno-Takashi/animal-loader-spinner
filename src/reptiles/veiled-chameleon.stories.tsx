import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { VEILED_CHAMELEON_INFO, VeiledChameleonSpinner } from "./veiled-chameleon.js";

const meta = {
  ...speciesMeta(VEILED_CHAMELEON_INFO),
  title: "Reptiles/VeiledChameleon",
  component: VeiledChameleonSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof VeiledChameleonSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(VeiledChameleonSpinner, VEILED_CHAMELEON_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  VeiledChameleonSpinner,
  VEILED_CHAMELEON_INFO,
  "behaviors",
);

/** Lays out every available morph. */
export const Morphs: Story = variationsStory(
  VeiledChameleonSpinner,
  VEILED_CHAMELEON_INFO,
  "morphs",
);
