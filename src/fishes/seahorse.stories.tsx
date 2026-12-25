import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { SEAHORSE_INFO, SeahorseSpinner } from "./seahorse.js";

const meta = {
  ...speciesMeta(SEAHORSE_INFO),
  title: "Fishes/Seahorse",
  component: SeahorseSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof SeahorseSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(SeahorseSpinner);

export const Behaviors: Story = variationsStory(SeahorseSpinner, SEAHORSE_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  SeahorseSpinner,
  SEAHORSE_INFO,
  "morphs",
  "NaturalForms",
);
