import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { JAPANESE_MAMUSHI_INFO, JapaneseMamushiSpinner } from "./japanese-mamushi.js";

const meta = {
  ...speciesMeta(JAPANESE_MAMUSHI_INFO),
  title: "Reptiles/JapaneseMamushi",
  component: JapaneseMamushiSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof JapaneseMamushiSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(JapaneseMamushiSpinner);

export const Behaviors: Story = variationsStory(
  JapaneseMamushiSpinner,
  JAPANESE_MAMUSHI_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  JapaneseMamushiSpinner,
  JAPANESE_MAMUSHI_INFO,
  "morphs",
);
