import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { THREE_TOED_SLOTH_INFO, ThreeToedSlothSpinner } from "./three-toed-sloth.js";

const meta = {
  ...speciesMeta(THREE_TOED_SLOTH_INFO),
  title: "Mammals/ThreeToedSloth",
  component: ThreeToedSlothSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof ThreeToedSlothSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(ThreeToedSlothSpinner);

export const Behaviors: Story = variationsStory(
  ThreeToedSlothSpinner,
  THREE_TOED_SLOTH_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  ThreeToedSlothSpinner,
  THREE_TOED_SLOTH_INFO,
  "morphs",
  "NaturalForms",
);
