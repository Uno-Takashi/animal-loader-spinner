import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { JAPANESE_GRASS_LIZARD_INFO, JapaneseGrassLizardSpinner } from "./japanese-grass-lizard.js";

const meta = {
  ...speciesMeta(JAPANESE_GRASS_LIZARD_INFO),
  title: "Reptiles/JapaneseGrassLizard",
  component: JapaneseGrassLizardSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof JapaneseGrassLizardSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(
  JapaneseGrassLizardSpinner,
  JAPANESE_GRASS_LIZARD_INFO,
);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  JapaneseGrassLizardSpinner,
  JAPANESE_GRASS_LIZARD_INFO,
  "behaviors",
);
