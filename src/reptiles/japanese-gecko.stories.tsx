import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { JAPANESE_GECKO_INFO, JapaneseGeckoSpinner } from "./japanese-gecko.js";

const meta = {
  ...speciesMeta(JAPANESE_GECKO_INFO),
  title: "Reptiles/JapaneseGecko",
  component: JapaneseGeckoSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof JapaneseGeckoSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(JapaneseGeckoSpinner);

export const Behaviors: Story = variationsStory(
  JapaneseGeckoSpinner,
  JAPANESE_GECKO_INFO,
  "behaviors",
);
