import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { WHITE_STORK_INFO, WhiteStorkSpinner } from "./white-stork.js";

const meta = {
  ...speciesMeta(WHITE_STORK_INFO),
  title: "Birds/WhiteStork",
  component: WhiteStorkSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof WhiteStorkSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(WhiteStorkSpinner);

export const Behaviors: Story = variationsStory(WhiteStorkSpinner, WHITE_STORK_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  WhiteStorkSpinner,
  WHITE_STORK_INFO,
  "morphs",
  "LifeStages",
);
