import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { RABBIT_INFO, RabbitSpinner } from "./rabbit.js";

const meta = {
  ...speciesMeta(RABBIT_INFO),
  title: "Mammals/Rabbit",
  component: RabbitSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof RabbitSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(RabbitSpinner);

export const Behaviors: Story = variationsStory(RabbitSpinner, RABBIT_INFO, "behaviors");

export const Morphs: Story = variationsStory(RabbitSpinner, RABBIT_INFO, "morphs");
