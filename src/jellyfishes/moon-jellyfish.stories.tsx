import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { MOON_JELLYFISH_INFO, MoonJellyfishSpinner } from "./moon-jellyfish.js";

const meta = {
  ...speciesMeta(MOON_JELLYFISH_INFO),
  title: "Jellyfishes/MoonJellyfish",
  component: MoonJellyfishSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof MoonJellyfishSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(MoonJellyfishSpinner);

export const Behaviors: Story = variationsStory(
  MoonJellyfishSpinner,
  MOON_JELLYFISH_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  MoonJellyfishSpinner,
  MOON_JELLYFISH_INFO,
  "morphs",
  "NaturalForms",
);
