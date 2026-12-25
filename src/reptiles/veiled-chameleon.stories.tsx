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

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(VeiledChameleonSpinner);

export const Behaviors: Story = variationsStory(
  VeiledChameleonSpinner,
  VEILED_CHAMELEON_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  VeiledChameleonSpinner,
  VEILED_CHAMELEON_INFO,
  "morphs",
);
