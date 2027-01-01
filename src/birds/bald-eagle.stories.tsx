import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { BALD_EAGLE_INFO, BaldEagleSpinner } from "./bald-eagle.js";

const meta = {
  ...speciesMeta(BALD_EAGLE_INFO),
  title: "Birds/BaldEagle",
  component: BaldEagleSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof BaldEagleSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(BaldEagleSpinner);

export const Behaviors: Story = variationsStory(BaldEagleSpinner, BALD_EAGLE_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  BaldEagleSpinner,
  BALD_EAGLE_INFO,
  "morphs",
  "LifeStages",
);
