import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { BOTTLENOSE_DOLPHIN_INFO, BottlenoseDolphinSpinner } from "./bottlenose-dolphin.js";

const meta = {
  ...speciesMeta(BOTTLENOSE_DOLPHIN_INFO),
  title: "Mammals/BottlenoseDolphin",
  component: BottlenoseDolphinSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof BottlenoseDolphinSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(BottlenoseDolphinSpinner);

export const Behaviors: Story = variationsStory(
  BottlenoseDolphinSpinner,
  BOTTLENOSE_DOLPHIN_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  BottlenoseDolphinSpinner,
  BOTTLENOSE_DOLPHIN_INFO,
  "morphs",
  "NaturalForms",
);
