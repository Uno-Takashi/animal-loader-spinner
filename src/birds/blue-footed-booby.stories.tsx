import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { BLUE_FOOTED_BOOBY_INFO, BlueFootedBoobySpinner } from "./blue-footed-booby.js";

const meta = {
  ...speciesMeta(BLUE_FOOTED_BOOBY_INFO),
  title: "Birds/BlueFootedBooby",
  component: BlueFootedBoobySpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof BlueFootedBoobySpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(BlueFootedBoobySpinner);

export const Behaviors: Story = variationsStory(
  BlueFootedBoobySpinner,
  BLUE_FOOTED_BOOBY_INFO,
  "behaviors",
);
