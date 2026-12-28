import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { COMMON_CUTTLEFISH_INFO, CommonCuttlefishSpinner } from "./common-cuttlefish.js";

const meta = {
  ...speciesMeta(COMMON_CUTTLEFISH_INFO),
  title: "Mollusks/CommonCuttlefish",
  component: CommonCuttlefishSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof CommonCuttlefishSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(CommonCuttlefishSpinner);

export const Behaviors: Story = variationsStory(
  CommonCuttlefishSpinner,
  COMMON_CUTTLEFISH_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  CommonCuttlefishSpinner,
  COMMON_CUTTLEFISH_INFO,
  "morphs",
  "NaturalForms",
);
