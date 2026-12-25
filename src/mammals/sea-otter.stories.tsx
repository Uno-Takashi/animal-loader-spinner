import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { SEA_OTTER_INFO, SeaOtterSpinner } from "./sea-otter.js";

const meta = {
  ...speciesMeta(SEA_OTTER_INFO),
  title: "Mammals/SeaOtter",
  component: SeaOtterSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof SeaOtterSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(SeaOtterSpinner);

export const Behaviors: Story = variationsStory(SeaOtterSpinner, SEA_OTTER_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  SeaOtterSpinner,
  SEA_OTTER_INFO,
  "morphs",
  "NaturalForms",
);
