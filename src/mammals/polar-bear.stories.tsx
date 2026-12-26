import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { POLAR_BEAR_INFO, PolarBearSpinner } from "./polar-bear.js";

const meta = {
  ...speciesMeta(POLAR_BEAR_INFO),
  title: "Mammals/PolarBear",
  component: PolarBearSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof PolarBearSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(PolarBearSpinner);

export const Behaviors: Story = variationsStory(PolarBearSpinner, POLAR_BEAR_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  PolarBearSpinner,
  POLAR_BEAR_INFO,
  "morphs",
  "NaturalForms",
);
