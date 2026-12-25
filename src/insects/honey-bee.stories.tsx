import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { HONEY_BEE_INFO, HoneyBeeSpinner } from "./honey-bee.js";

const meta = {
  ...speciesMeta(HONEY_BEE_INFO),
  title: "Insects/HoneyBee",
  component: HoneyBeeSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof HoneyBeeSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(HoneyBeeSpinner);

export const Behaviors: Story = variationsStory(HoneyBeeSpinner, HONEY_BEE_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  HoneyBeeSpinner,
  HONEY_BEE_INFO,
  "morphs",
  "NaturalForms",
);
