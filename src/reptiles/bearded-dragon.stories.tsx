import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { BEARDED_DRAGON_INFO, BeardedDragonSpinner } from "./bearded-dragon.js";

const meta = {
  ...speciesMeta(BEARDED_DRAGON_INFO),
  title: "Reptiles/BeardedDragon",
  component: BeardedDragonSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof BeardedDragonSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(BeardedDragonSpinner);

export const Behaviors: Story = variationsStory(
  BeardedDragonSpinner,
  BEARDED_DRAGON_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(BeardedDragonSpinner, BEARDED_DRAGON_INFO, "morphs");
