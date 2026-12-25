import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { ASIAN_SWALLOWTAIL_INFO, AsianSwallowtailSpinner } from "./asian-swallowtail.js";

const meta = {
  ...speciesMeta(ASIAN_SWALLOWTAIL_INFO),
  title: "Insects/AsianSwallowtail",
  component: AsianSwallowtailSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof AsianSwallowtailSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(AsianSwallowtailSpinner);

export const Behaviors: Story = variationsStory(
  AsianSwallowtailSpinner,
  ASIAN_SWALLOWTAIL_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  AsianSwallowtailSpinner,
  ASIAN_SWALLOWTAIL_INFO,
  "morphs",
  "NaturalForms",
);
