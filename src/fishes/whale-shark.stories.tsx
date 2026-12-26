import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { WHALE_SHARK_INFO, WhaleSharkSpinner } from "./whale-shark.js";

const meta = {
  ...speciesMeta(WHALE_SHARK_INFO),
  title: "Fishes/WhaleShark",
  component: WhaleSharkSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof WhaleSharkSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(WhaleSharkSpinner);

export const Behaviors: Story = variationsStory(WhaleSharkSpinner, WHALE_SHARK_INFO, "behaviors");
