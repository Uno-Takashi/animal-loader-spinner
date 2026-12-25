import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { SEVEN_SPOT_LADYBIRD_INFO, SevenSpotLadybirdSpinner } from "./seven-spot-ladybird.js";

const meta = {
  ...speciesMeta(SEVEN_SPOT_LADYBIRD_INFO),
  title: "Insects/SevenSpotLadybird",
  component: SevenSpotLadybirdSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof SevenSpotLadybirdSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(SevenSpotLadybirdSpinner);

export const Behaviors: Story = variationsStory(
  SevenSpotLadybirdSpinner,
  SEVEN_SPOT_LADYBIRD_INFO,
  "behaviors",
);
