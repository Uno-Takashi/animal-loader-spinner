import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { GARDEN_SNAIL_INFO, GardenSnailSpinner } from "./garden-snail.js";

const meta = {
  ...speciesMeta(GARDEN_SNAIL_INFO),
  title: "Mollusks/GardenSnail",
  component: GardenSnailSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof GardenSnailSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(GardenSnailSpinner);

export const Behaviors: Story = variationsStory(GardenSnailSpinner, GARDEN_SNAIL_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  GardenSnailSpinner,
  GARDEN_SNAIL_INFO,
  "morphs",
  "NaturalForms",
);
