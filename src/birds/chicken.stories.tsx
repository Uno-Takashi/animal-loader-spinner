import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { CHICKEN_INFO, ChickenSpinner } from "./chicken.js";

const meta = {
  ...speciesMeta(CHICKEN_INFO),
  title: "Birds/Chicken",
  component: ChickenSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof ChickenSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(ChickenSpinner);

export const Behaviors: Story = variationsStory(ChickenSpinner, CHICKEN_INFO, "behaviors");

export const Morphs: Story = variationsStory(ChickenSpinner, CHICKEN_INFO, "morphs");
