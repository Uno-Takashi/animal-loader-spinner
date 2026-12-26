import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { PORCUPINEFISH_INFO, PorcupinefishSpinner } from "./porcupinefish.js";

const meta = {
  ...speciesMeta(PORCUPINEFISH_INFO),
  title: "Fishes/Porcupinefish",
  component: PorcupinefishSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof PorcupinefishSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(PorcupinefishSpinner);

export const Behaviors: Story = variationsStory(
  PorcupinefishSpinner,
  PORCUPINEFISH_INFO,
  "behaviors",
);
