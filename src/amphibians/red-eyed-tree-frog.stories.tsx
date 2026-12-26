import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { RED_EYED_TREE_FROG_INFO, RedEyedTreeFrogSpinner } from "./red-eyed-tree-frog.js";

const meta = {
  ...speciesMeta(RED_EYED_TREE_FROG_INFO),
  title: "Amphibians/RedEyedTreeFrog",
  component: RedEyedTreeFrogSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof RedEyedTreeFrogSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(RedEyedTreeFrogSpinner);

export const Behaviors: Story = variationsStory(
  RedEyedTreeFrogSpinner,
  RED_EYED_TREE_FROG_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  RedEyedTreeFrogSpinner,
  RED_EYED_TREE_FROG_INFO,
  "morphs",
  "Locales",
);
