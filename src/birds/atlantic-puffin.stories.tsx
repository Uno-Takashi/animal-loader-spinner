import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { ATLANTIC_PUFFIN_INFO, AtlanticPuffinSpinner } from "./atlantic-puffin.js";

const meta = {
  ...speciesMeta(ATLANTIC_PUFFIN_INFO),
  title: "Birds/AtlanticPuffin",
  component: AtlanticPuffinSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof AtlanticPuffinSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(AtlanticPuffinSpinner);

export const Behaviors: Story = variationsStory(
  AtlanticPuffinSpinner,
  ATLANTIC_PUFFIN_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  AtlanticPuffinSpinner,
  ATLANTIC_PUFFIN_INFO,
  "morphs",
  "NaturalForms",
);
