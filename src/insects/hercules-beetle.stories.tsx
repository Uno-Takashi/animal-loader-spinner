import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { HERCULES_BEETLE_INFO, HerculesBeetleSpinner } from "./hercules-beetle.js";

const meta = {
  ...speciesMeta(HERCULES_BEETLE_INFO),
  title: "Insects/HerculesBeetle",
  component: HerculesBeetleSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof HerculesBeetleSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(HerculesBeetleSpinner);

export const Behaviors: Story = variationsStory(
  HerculesBeetleSpinner,
  HERCULES_BEETLE_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  HerculesBeetleSpinner,
  HERCULES_BEETLE_INFO,
  "morphs",
  "NaturalForms",
);
