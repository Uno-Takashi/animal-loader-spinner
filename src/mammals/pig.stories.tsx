import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { PIG_INFO, PigSpinner } from "./pig.js";

const meta = {
  ...speciesMeta(PIG_INFO),
  title: "Mammals/Pig",
  component: PigSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof PigSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(PigSpinner);

export const Behaviors: Story = variationsStory(PigSpinner, PIG_INFO, "behaviors");
