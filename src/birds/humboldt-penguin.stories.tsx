import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { HUMBOLDT_PENGUIN_INFO, HumboldtPenguinSpinner } from "./humboldt-penguin.js";

const meta = {
  ...speciesMeta(HUMBOLDT_PENGUIN_INFO),
  title: "Birds/HumboldtPenguin",
  component: HumboldtPenguinSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof HumboldtPenguinSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(HumboldtPenguinSpinner);

export const Behaviors: Story = variationsStory(
  HumboldtPenguinSpinner,
  HUMBOLDT_PENGUIN_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  HumboldtPenguinSpinner,
  HUMBOLDT_PENGUIN_INFO,
  "morphs",
  "LifeStages",
);
