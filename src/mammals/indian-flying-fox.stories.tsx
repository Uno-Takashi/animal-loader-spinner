import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { INDIAN_FLYING_FOX_INFO, IndianFlyingFoxSpinner } from "./indian-flying-fox.js";

const meta = {
  ...speciesMeta(INDIAN_FLYING_FOX_INFO),
  title: "Mammals/IndianFlyingFox",
  component: IndianFlyingFoxSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof IndianFlyingFoxSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(IndianFlyingFoxSpinner);

export const Behaviors: Story = variationsStory(
  IndianFlyingFoxSpinner,
  INDIAN_FLYING_FOX_INFO,
  "behaviors",
);
