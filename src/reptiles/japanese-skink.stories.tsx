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

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(JapaneseSkinkSpinner, JAPANESE_SKINK_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  JapaneseSkinkSpinner,
  JAPANESE_SKINK_INFO,
  "behaviors",
);

/** Lays out every available life stage (the "morphs" of this species are life stages, not breeds). */
export const Morphs: Story = variationsStory(JapaneseSkinkSpinner, JAPANESE_SKINK_INFO, "morphs");
