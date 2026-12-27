import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { PLATYPUS_INFO, PlatypusSpinner } from "./platypus.js";

const meta = {
  ...speciesMeta(PLATYPUS_INFO),
  title: "Mammals/Platypus",
  component: PlatypusSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof PlatypusSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(PlatypusSpinner);

export const Behaviors: Story = variationsStory(PlatypusSpinner, PLATYPUS_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  PlatypusSpinner,
  PLATYPUS_INFO,
  "morphs",
  "NaturalForms",
);
