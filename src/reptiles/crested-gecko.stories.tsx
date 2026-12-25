import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { CRESTED_GECKO_INFO, CrestedGeckoSpinner } from "./crested-gecko.js";

const meta = {
  ...speciesMeta(CRESTED_GECKO_INFO),
  title: "Reptiles/CrestedGecko",
  component: CrestedGeckoSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof CrestedGeckoSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(CrestedGeckoSpinner);

export const Behaviors: Story = variationsStory(
  CrestedGeckoSpinner,
  CRESTED_GECKO_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(CrestedGeckoSpinner, CRESTED_GECKO_INFO, "morphs");
