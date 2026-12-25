import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { GOSHAWK_INFO, GoshawkSpinner } from "./goshawk.js";

const meta = {
  ...speciesMeta(GOSHAWK_INFO),
  title: "Birds/Goshawk",
  component: GoshawkSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof GoshawkSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(GoshawkSpinner);

export const Behaviors: Story = variationsStory(GoshawkSpinner, GOSHAWK_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  GoshawkSpinner,
  GOSHAWK_INFO,
  "morphs",
  "NaturalForms",
);
