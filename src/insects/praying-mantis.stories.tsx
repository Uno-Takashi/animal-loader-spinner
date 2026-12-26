import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { PRAYING_MANTIS_INFO, PrayingMantisSpinner } from "./praying-mantis.js";

const meta = {
  ...speciesMeta(PRAYING_MANTIS_INFO),
  title: "Insects/PrayingMantis",
  component: PrayingMantisSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof PrayingMantisSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(PrayingMantisSpinner);

export const Behaviors: Story = variationsStory(
  PrayingMantisSpinner,
  PRAYING_MANTIS_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  PrayingMantisSpinner,
  PRAYING_MANTIS_INFO,
  "morphs",
  "NaturalForms",
);
