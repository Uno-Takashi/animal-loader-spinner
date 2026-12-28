import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { CHIMPANZEE_INFO, ChimpanzeeSpinner } from "./chimpanzee.js";

const meta = {
  ...speciesMeta(CHIMPANZEE_INFO),
  title: "Mammals/Chimpanzee",
  component: ChimpanzeeSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof ChimpanzeeSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(ChimpanzeeSpinner);

export const Behaviors: Story = variationsStory(ChimpanzeeSpinner, CHIMPANZEE_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  ChimpanzeeSpinner,
  CHIMPANZEE_INFO,
  "morphs",
  "LifeStages",
);
