import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { TOCO_TOUCAN_INFO, TocoToucanSpinner } from "./toco-toucan.js";

const meta = {
  ...speciesMeta(TOCO_TOUCAN_INFO),
  title: "Birds/TocoToucan",
  component: TocoToucanSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof TocoToucanSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(TocoToucanSpinner);

export const Behaviors: Story = variationsStory(TocoToucanSpinner, TOCO_TOUCAN_INFO, "behaviors");
