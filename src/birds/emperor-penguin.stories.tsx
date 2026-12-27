import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { EMPEROR_PENGUIN_INFO, EmperorPenguinSpinner } from "./emperor-penguin.js";

const meta = {
  ...speciesMeta(EMPEROR_PENGUIN_INFO),
  title: "Birds/EmperorPenguin",
  component: EmperorPenguinSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof EmperorPenguinSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(EmperorPenguinSpinner);

export const Behaviors: Story = variationsStory(
  EmperorPenguinSpinner,
  EMPEROR_PENGUIN_INFO,
  "behaviors",
);
