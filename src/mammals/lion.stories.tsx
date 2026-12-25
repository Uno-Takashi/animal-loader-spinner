import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { LION_INFO, LionSpinner } from "./lion.js";

const meta = {
  ...speciesMeta(LION_INFO),
  title: "Mammals/Lion",
  component: LionSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof LionSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(LionSpinner);

export const Behaviors: Story = variationsStory(LionSpinner, LION_INFO, "behaviors");

export const Morphs: Story = variationsStory(LionSpinner, LION_INFO, "morphs", "NaturalForms");
