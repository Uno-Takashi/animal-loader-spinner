import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { RED_PANDA_INFO, RedPandaSpinner } from "./red-panda.js";

const meta = {
  ...speciesMeta(RED_PANDA_INFO),
  title: "Mammals/RedPanda",
  component: RedPandaSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof RedPandaSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(RedPandaSpinner);

export const Behaviors: Story = variationsStory(RedPandaSpinner, RED_PANDA_INFO, "behaviors");

export const Morphs: Story = variationsStory(RedPandaSpinner, RED_PANDA_INFO, "morphs", "Locales");
