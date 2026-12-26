import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { EMPEROR_DRAGONFLY_INFO, EmperorDragonflySpinner } from "./emperor-dragonfly.js";

const meta = {
  ...speciesMeta(EMPEROR_DRAGONFLY_INFO),
  title: "Insects/EmperorDragonfly",
  component: EmperorDragonflySpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof EmperorDragonflySpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(EmperorDragonflySpinner);

export const Behaviors: Story = variationsStory(
  EmperorDragonflySpinner,
  EMPEROR_DRAGONFLY_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  EmperorDragonflySpinner,
  EMPEROR_DRAGONFLY_INFO,
  "morphs",
  "NaturalForms",
);
