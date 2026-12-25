import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { CLOWNFISH_INFO, ClownfishSpinner } from "./clownfish.js";

const meta = {
  ...speciesMeta(CLOWNFISH_INFO),
  title: "Fishes/Clownfish",
  component: ClownfishSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof ClownfishSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(ClownfishSpinner);

export const Behaviors: Story = variationsStory(ClownfishSpinner, CLOWNFISH_INFO, "behaviors");

export const Morphs: Story = variationsStory(ClownfishSpinner, CLOWNFISH_INFO, "morphs");
