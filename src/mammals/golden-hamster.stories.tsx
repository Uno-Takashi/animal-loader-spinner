import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { GOLDEN_HAMSTER_INFO, GoldenHamsterSpinner } from "./golden-hamster.js";

const meta = {
  ...speciesMeta(GOLDEN_HAMSTER_INFO),
  title: "Mammals/GoldenHamster",
  component: GoldenHamsterSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof GoldenHamsterSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(GoldenHamsterSpinner);

export const Behaviors: Story = variationsStory(
  GoldenHamsterSpinner,
  GOLDEN_HAMSTER_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(GoldenHamsterSpinner, GOLDEN_HAMSTER_INFO, "morphs");
