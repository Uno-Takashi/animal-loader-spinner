import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { MALLARD_INFO, MallardSpinner } from "./mallard.js";

const meta = {
  ...speciesMeta(MALLARD_INFO),
  title: "Birds/Mallard",
  component: MallardSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof MallardSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(MallardSpinner);

export const Behaviors: Story = variationsStory(MallardSpinner, MALLARD_INFO, "behaviors");

export const Morphs: Story = variationsStory(MallardSpinner, MALLARD_INFO, "morphs");
