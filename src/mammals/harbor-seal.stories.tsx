import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { HARBOR_SEAL_INFO, HarborSealSpinner } from "./harbor-seal.js";

const meta = {
  ...speciesMeta(HARBOR_SEAL_INFO),
  title: "Mammals/HarborSeal",
  component: HarborSealSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof HarborSealSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(HarborSealSpinner);

export const Behaviors: Story = variationsStory(HarborSealSpinner, HARBOR_SEAL_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  HarborSealSpinner,
  HARBOR_SEAL_INFO,
  "morphs",
  "NaturalForms",
);
