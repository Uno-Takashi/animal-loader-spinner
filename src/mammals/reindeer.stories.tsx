import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { REINDEER_INFO, ReindeerSpinner } from "./reindeer.js";

const meta = {
  ...speciesMeta(REINDEER_INFO),
  title: "Mammals/Reindeer",
  component: ReindeerSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof ReindeerSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(ReindeerSpinner);

export const Behaviors: Story = variationsStory(ReindeerSpinner, REINDEER_INFO, "behaviors");

export const Morphs: Story = variationsStory(ReindeerSpinner, REINDEER_INFO, "morphs");
