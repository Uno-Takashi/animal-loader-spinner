import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { EARTH_TIGER_INFO, EarthTigerSpinner } from "./earth-tiger.js";

const meta = {
  ...speciesMeta(EARTH_TIGER_INFO),
  title: "Arachnids/EarthTiger",
  component: EarthTigerSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof EarthTigerSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(EarthTigerSpinner);

export const Behaviors: Story = variationsStory(EarthTigerSpinner, EARTH_TIGER_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  EarthTigerSpinner,
  EARTH_TIGER_INFO,
  "morphs",
  "LifeStages",
);
