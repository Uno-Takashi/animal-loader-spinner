import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { GENJI_FIREFLY_INFO, GenjiFireflySpinner } from "./genji-firefly.js";

const meta = {
  ...speciesMeta(GENJI_FIREFLY_INFO),
  title: "Insects/GenjiFirefly",
  component: GenjiFireflySpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof GenjiFireflySpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(GenjiFireflySpinner);

export const Behaviors: Story = variationsStory(
  GenjiFireflySpinner,
  GENJI_FIREFLY_INFO,
  "behaviors",
);
