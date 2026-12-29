import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { SIKA_DEER_INFO, SikaDeerSpinner } from "./sika-deer.js";

const meta = {
  ...speciesMeta(SIKA_DEER_INFO),
  title: "Mammals/SikaDeer",
  component: SikaDeerSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof SikaDeerSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(SikaDeerSpinner);

export const Behaviors: Story = variationsStory(SikaDeerSpinner, SIKA_DEER_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  SikaDeerSpinner,
  SIKA_DEER_INFO,
  "morphs",
  "NaturalForms",
);
