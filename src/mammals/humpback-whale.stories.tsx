import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { HUMPBACK_WHALE_INFO, HumpbackWhaleSpinner } from "./humpback-whale.js";

const meta = {
  ...speciesMeta(HUMPBACK_WHALE_INFO),
  title: "Mammals/HumpbackWhale",
  component: HumpbackWhaleSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof HumpbackWhaleSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(HumpbackWhaleSpinner);

export const Behaviors: Story = variationsStory(
  HumpbackWhaleSpinner,
  HUMPBACK_WHALE_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  HumpbackWhaleSpinner,
  HUMPBACK_WHALE_INFO,
  "morphs",
  "NaturalForms",
);
