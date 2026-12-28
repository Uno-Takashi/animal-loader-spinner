import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { BULLFROG_INFO, BullfrogSpinner } from "./bullfrog.js";

const meta = {
  ...speciesMeta(BULLFROG_INFO),
  title: "Amphibians/Bullfrog",
  component: BullfrogSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof BullfrogSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(BullfrogSpinner);

export const Behaviors: Story = variationsStory(BullfrogSpinner, BULLFROG_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  BullfrogSpinner,
  BULLFROG_INFO,
  "morphs",
  "NaturalForms",
);
