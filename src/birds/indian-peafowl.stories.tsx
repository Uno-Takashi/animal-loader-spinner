import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { INDIAN_PEAFOWL_INFO, IndianPeafowlSpinner } from "./indian-peafowl.js";

const meta = {
  ...speciesMeta(INDIAN_PEAFOWL_INFO),
  title: "Birds/IndianPeafowl",
  component: IndianPeafowlSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof IndianPeafowlSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(IndianPeafowlSpinner);

export const Behaviors: Story = variationsStory(
  IndianPeafowlSpinner,
  INDIAN_PEAFOWL_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(IndianPeafowlSpinner, INDIAN_PEAFOWL_INFO, "morphs");
