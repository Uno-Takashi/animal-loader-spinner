import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { SHEEP_INFO, SheepSpinner } from "./sheep.js";

const meta = {
  ...speciesMeta(SHEEP_INFO),
  title: "Mammals/Sheep",
  component: SheepSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof SheepSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(SheepSpinner);

export const Behaviors: Story = variationsStory(SheepSpinner, SHEEP_INFO, "behaviors");

export const Morphs: Story = variationsStory(SheepSpinner, SHEEP_INFO, "morphs");
