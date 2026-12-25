import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { GARDEN_EEL_INFO, GardenEelSpinner } from "./garden-eel.js";

const meta = {
  ...speciesMeta(GARDEN_EEL_INFO),
  title: "Fishes/GardenEel",
  component: GardenEelSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof GardenEelSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(GardenEelSpinner);

export const Behaviors: Story = variationsStory(GardenEelSpinner, GARDEN_EEL_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  GardenEelSpinner,
  GARDEN_EEL_INFO,
  "morphs",
  "LifeStages",
);
