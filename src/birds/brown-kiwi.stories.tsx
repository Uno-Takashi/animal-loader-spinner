import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { BROWN_KIWI_INFO, BrownKiwiSpinner } from "./brown-kiwi.js";

const meta = {
  ...speciesMeta(BROWN_KIWI_INFO),
  title: "Birds/BrownKiwi",
  component: BrownKiwiSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof BrownKiwiSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(BrownKiwiSpinner);

export const Behaviors: Story = variationsStory(BrownKiwiSpinner, BROWN_KIWI_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  BrownKiwiSpinner,
  BROWN_KIWI_INFO,
  "morphs",
  "NaturalForms",
);
