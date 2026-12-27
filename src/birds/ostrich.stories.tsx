import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { OSTRICH_INFO, OstrichSpinner } from "./ostrich.js";

const meta = {
  ...speciesMeta(OSTRICH_INFO),
  title: "Birds/Ostrich",
  component: OstrichSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof OstrichSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(OstrichSpinner);

export const Behaviors: Story = variationsStory(OstrichSpinner, OSTRICH_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  OstrichSpinner,
  OSTRICH_INFO,
  "morphs",
  "NaturalForms",
);
