import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { RACCOON_INFO, RaccoonSpinner } from "./raccoon.js";

const meta = {
  ...speciesMeta(RACCOON_INFO),
  title: "Mammals/Raccoon",
  component: RaccoonSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof RaccoonSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(RaccoonSpinner);

export const Behaviors: Story = variationsStory(RaccoonSpinner, RACCOON_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  RaccoonSpinner,
  RACCOON_INFO,
  "morphs",
  "NaturalForms",
);
