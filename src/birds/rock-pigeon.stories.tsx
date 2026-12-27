import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { ROCK_PIGEON_INFO, RockPigeonSpinner } from "./rock-pigeon.js";

const meta = {
  ...speciesMeta(ROCK_PIGEON_INFO),
  title: "Birds/RockPigeon",
  component: RockPigeonSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof RockPigeonSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(RockPigeonSpinner);

export const Behaviors: Story = variationsStory(RockPigeonSpinner, ROCK_PIGEON_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  RockPigeonSpinner,
  ROCK_PIGEON_INFO,
  "morphs",
  "NaturalForms",
);
