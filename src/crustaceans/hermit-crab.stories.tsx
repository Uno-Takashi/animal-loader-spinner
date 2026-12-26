import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { HERMIT_CRAB_INFO, HermitCrabSpinner } from "./hermit-crab.js";

const meta = {
  ...speciesMeta(HERMIT_CRAB_INFO),
  title: "Crustaceans/HermitCrab",
  component: HermitCrabSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof HermitCrabSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(HermitCrabSpinner);

export const Behaviors: Story = variationsStory(HermitCrabSpinner, HERMIT_CRAB_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  HermitCrabSpinner,
  HERMIT_CRAB_INFO,
  "morphs",
  "LifeStages",
);
