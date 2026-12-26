import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { SACRED_SCARAB_INFO, SacredScarabSpinner } from "./sacred-scarab.js";

const meta = {
  ...speciesMeta(SACRED_SCARAB_INFO),
  title: "Insects/SacredScarab",
  component: SacredScarabSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof SacredScarabSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(SacredScarabSpinner);

export const Behaviors: Story = variationsStory(
  SacredScarabSpinner,
  SACRED_SCARAB_INFO,
  "behaviors",
);
