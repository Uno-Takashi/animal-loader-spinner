import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { OCEAN_SUNFISH_INFO, OceanSunfishSpinner } from "./ocean-sunfish.js";

const meta = {
  ...speciesMeta(OCEAN_SUNFISH_INFO),
  title: "Fishes/OceanSunfish",
  component: OceanSunfishSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof OceanSunfishSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(OceanSunfishSpinner);

export const Behaviors: Story = variationsStory(
  OceanSunfishSpinner,
  OCEAN_SUNFISH_INFO,
  "behaviors",
);
