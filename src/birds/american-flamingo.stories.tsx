import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { AMERICAN_FLAMINGO_INFO, AmericanFlamingoSpinner } from "./american-flamingo.js";

const meta = {
  ...speciesMeta(AMERICAN_FLAMINGO_INFO),
  title: "Birds/AmericanFlamingo",
  component: AmericanFlamingoSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof AmericanFlamingoSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(AmericanFlamingoSpinner);

export const Behaviors: Story = variationsStory(
  AmericanFlamingoSpinner,
  AMERICAN_FLAMINGO_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  AmericanFlamingoSpinner,
  AMERICAN_FLAMINGO_INFO,
  "morphs",
  "LifeStages",
);
