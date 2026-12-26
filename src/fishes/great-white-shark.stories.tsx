import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { GREAT_WHITE_SHARK_INFO, GreatWhiteSharkSpinner } from "./great-white-shark.js";

const meta = {
  ...speciesMeta(GREAT_WHITE_SHARK_INFO),
  title: "Fishes/GreatWhiteShark",
  component: GreatWhiteSharkSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof GreatWhiteSharkSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(GreatWhiteSharkSpinner);

export const Behaviors: Story = variationsStory(
  GreatWhiteSharkSpinner,
  GREAT_WHITE_SHARK_INFO,
  "behaviors",
);
