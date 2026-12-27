import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { RED_FOX_INFO, RedFoxSpinner } from "./red-fox.js";

const meta = {
  ...speciesMeta(RED_FOX_INFO),
  title: "Mammals/RedFox",
  component: RedFoxSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof RedFoxSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(RedFoxSpinner);

export const Behaviors: Story = variationsStory(RedFoxSpinner, RED_FOX_INFO, "behaviors");

export const Morphs: Story = variationsStory(RedFoxSpinner, RED_FOX_INFO, "morphs", "NaturalForms");
