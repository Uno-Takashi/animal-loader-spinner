import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { GRAY_WOLF_INFO, GrayWolfSpinner } from "./gray-wolf.js";

const meta = {
  ...speciesMeta(GRAY_WOLF_INFO),
  title: "Mammals/GrayWolf",
  component: GrayWolfSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof GrayWolfSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(GrayWolfSpinner);

export const Behaviors: Story = variationsStory(GrayWolfSpinner, GRAY_WOLF_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  GrayWolfSpinner,
  GRAY_WOLF_INFO,
  "morphs",
  "NaturalForms",
);
