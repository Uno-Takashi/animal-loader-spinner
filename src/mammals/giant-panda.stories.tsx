import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { GIANT_PANDA_INFO, GiantPandaSpinner } from "./giant-panda.js";

const meta = {
  ...speciesMeta(GIANT_PANDA_INFO),
  title: "Mammals/GiantPanda",
  component: GiantPandaSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof GiantPandaSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(GiantPandaSpinner);

export const Behaviors: Story = variationsStory(GiantPandaSpinner, GIANT_PANDA_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  GiantPandaSpinner,
  GIANT_PANDA_INFO,
  "morphs",
  "NaturalForms",
);
