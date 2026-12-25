import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { HERMANN_TORTOISE_INFO, HermannTortoiseSpinner } from "./hermann-tortoise.js";

const meta = {
  ...speciesMeta(HERMANN_TORTOISE_INFO),
  title: "Reptiles/HermannTortoise",
  component: HermannTortoiseSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof HermannTortoiseSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(HermannTortoiseSpinner);

export const Behaviors: Story = variationsStory(
  HermannTortoiseSpinner,
  HERMANN_TORTOISE_INFO,
  "behaviors",
);
