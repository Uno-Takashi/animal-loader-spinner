import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { HORSE_INFO, HorseSpinner } from "./horse.js";

const meta = {
  ...speciesMeta(HORSE_INFO),
  title: "Mammals/Horse",
  component: HorseSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof HorseSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(HorseSpinner);

export const Behaviors: Story = variationsStory(HorseSpinner, HORSE_INFO, "behaviors");

export const Morphs: Story = variationsStory(HorseSpinner, HORSE_INFO, "morphs");
