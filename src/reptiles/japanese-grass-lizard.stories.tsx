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

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(JapaneseGrassLizardSpinner);

export const Behaviors: Story = variationsStory(
  JapaneseGrassLizardSpinner,
  JAPANESE_GRASS_LIZARD_INFO,
  "behaviors",
);
