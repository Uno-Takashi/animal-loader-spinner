import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { RED_RUNNER_ROACH_INFO, RedRunnerRoachSpinner } from "./red-runner-roach.js";

const meta = {
  ...speciesMeta(RED_RUNNER_ROACH_INFO),
  title: "Insects/RedRunnerRoach",
  component: RedRunnerRoachSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof RedRunnerRoachSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(RedRunnerRoachSpinner);

export const Behaviors: Story = variationsStory(
  RedRunnerRoachSpinner,
  RED_RUNNER_ROACH_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  RedRunnerRoachSpinner,
  RED_RUNNER_ROACH_INFO,
  "morphs",
  "NaturalForms",
);
