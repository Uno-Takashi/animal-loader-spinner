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

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(JapaneseGeckoSpinner, JAPANESE_GECKO_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  JapaneseGeckoSpinner,
  JAPANESE_GECKO_INFO,
  "behaviors",
);
