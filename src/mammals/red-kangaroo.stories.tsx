import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { RED_KANGAROO_INFO, RedKangarooSpinner } from "./red-kangaroo.js";

const meta = {
  ...speciesMeta(RED_KANGAROO_INFO),
  title: "Mammals/RedKangaroo",
  component: RedKangarooSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof RedKangarooSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(RedKangarooSpinner);

export const Behaviors: Story = variationsStory(RedKangarooSpinner, RED_KANGAROO_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  RedKangarooSpinner,
  RED_KANGAROO_INFO,
  "morphs",
  "NaturalForms",
);
