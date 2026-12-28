import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { GOLDFISH_INFO, GoldfishSpinner } from "./goldfish.js";

const meta = {
  ...speciesMeta(GOLDFISH_INFO),
  title: "Fishes/Goldfish",
  component: GoldfishSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof GoldfishSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(GoldfishSpinner);

export const Behaviors: Story = variationsStory(GoldfishSpinner, GOLDFISH_INFO, "behaviors");

export const Morphs: Story = variationsStory(GoldfishSpinner, GOLDFISH_INFO, "morphs");
