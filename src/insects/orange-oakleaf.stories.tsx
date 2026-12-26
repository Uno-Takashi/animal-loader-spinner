import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { ORANGE_OAKLEAF_INFO, OrangeOakleafSpinner } from "./orange-oakleaf.js";

const meta = {
  ...speciesMeta(ORANGE_OAKLEAF_INFO),
  title: "Insects/OrangeOakleaf",
  component: OrangeOakleafSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof OrangeOakleafSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(OrangeOakleafSpinner);

export const Behaviors: Story = variationsStory(
  OrangeOakleafSpinner,
  ORANGE_OAKLEAF_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  OrangeOakleafSpinner,
  ORANGE_OAKLEAF_INFO,
  "morphs",
  "NaturalForms",
);
