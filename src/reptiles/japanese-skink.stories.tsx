import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { JAPANESE_SKINK_INFO, JapaneseSkinkSpinner } from "./japanese-skink.js";

const meta = {
  ...speciesMeta(JAPANESE_SKINK_INFO),
  title: "Reptiles/JapaneseSkink",
  component: JapaneseSkinkSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof JapaneseSkinkSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(JapaneseSkinkSpinner);

export const Behaviors: Story = variationsStory(
  JapaneseSkinkSpinner,
  JAPANESE_SKINK_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  JapaneseSkinkSpinner,
  JAPANESE_SKINK_INFO,
  "morphs",
  "LifeStages",
);
