import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { CAT_INFO, CatSpinner } from "./cat.js";

const meta = {
  ...speciesMeta(CAT_INFO),
  title: "Mammals/Cat",
  component: CatSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof CatSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(CatSpinner);

export const Behaviors: Story = variationsStory(CatSpinner, CAT_INFO, "behaviors");

export const Morphs: Story = variationsStory(CatSpinner, CAT_INFO, "morphs");
