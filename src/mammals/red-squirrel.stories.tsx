import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { RED_SQUIRREL_INFO, RedSquirrelSpinner } from "./red-squirrel.js";

const meta = {
  ...speciesMeta(RED_SQUIRREL_INFO),
  title: "Mammals/RedSquirrel",
  component: RedSquirrelSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof RedSquirrelSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(RedSquirrelSpinner);

export const Behaviors: Story = variationsStory(RedSquirrelSpinner, RED_SQUIRREL_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  RedSquirrelSpinner,
  RED_SQUIRREL_INFO,
  "morphs",
  "NaturalForms",
);
