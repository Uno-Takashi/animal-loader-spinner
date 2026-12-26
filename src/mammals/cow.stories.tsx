import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { COW_INFO, CowSpinner } from "./cow.js";

const meta = {
  ...speciesMeta(COW_INFO),
  title: "Mammals/Cow",
  component: CowSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof CowSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(CowSpinner);

export const Behaviors: Story = variationsStory(CowSpinner, COW_INFO, "behaviors");

export const Morphs: Story = variationsStory(CowSpinner, COW_INFO, "morphs");
