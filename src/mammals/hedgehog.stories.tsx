import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { HEDGEHOG_INFO, HedgehogSpinner } from "./hedgehog.js";

const meta = {
  ...speciesMeta(HEDGEHOG_INFO),
  title: "Mammals/Hedgehog",
  component: HedgehogSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof HedgehogSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(HedgehogSpinner);

export const Behaviors: Story = variationsStory(HedgehogSpinner, HEDGEHOG_INFO, "behaviors");

export const Morphs: Story = variationsStory(HedgehogSpinner, HEDGEHOG_INFO, "morphs");
