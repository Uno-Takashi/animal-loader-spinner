import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { BROWN_BEAR_INFO, BrownBearSpinner } from "./brown-bear.js";

const meta = {
  ...speciesMeta(BROWN_BEAR_INFO),
  title: "Mammals/BrownBear",
  component: BrownBearSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof BrownBearSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(BrownBearSpinner);

export const Behaviors: Story = variationsStory(BrownBearSpinner, BROWN_BEAR_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  BrownBearSpinner,
  BROWN_BEAR_INFO,
  "morphs",
  "NaturalForms",
);
