import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { CLEANER_SHRIMP_INFO, CleanerShrimpSpinner } from "./cleaner-shrimp.js";

const meta = {
  ...speciesMeta(CLEANER_SHRIMP_INFO),
  title: "Crustaceans/CleanerShrimp",
  component: CleanerShrimpSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof CleanerShrimpSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(CleanerShrimpSpinner);

export const Behaviors: Story = variationsStory(
  CleanerShrimpSpinner,
  CLEANER_SHRIMP_INFO,
  "behaviors",
);
