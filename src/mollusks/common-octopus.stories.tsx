import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { COMMON_OCTOPUS_INFO, CommonOctopusSpinner } from "./common-octopus.js";

const meta = {
  ...speciesMeta(COMMON_OCTOPUS_INFO),
  title: "Mollusks/CommonOctopus",
  component: CommonOctopusSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof CommonOctopusSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(CommonOctopusSpinner);

export const Behaviors: Story = variationsStory(
  CommonOctopusSpinner,
  COMMON_OCTOPUS_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  CommonOctopusSpinner,
  COMMON_OCTOPUS_INFO,
  "morphs",
  "NaturalForms",
);
