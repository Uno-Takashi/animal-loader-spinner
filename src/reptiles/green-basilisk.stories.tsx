import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { GREEN_BASILISK_INFO, GreenBasiliskSpinner } from "./green-basilisk.js";

const meta = {
  ...speciesMeta(GREEN_BASILISK_INFO),
  title: "Reptiles/GreenBasilisk",
  component: GreenBasiliskSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof GreenBasiliskSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(GreenBasiliskSpinner);

export const Behaviors: Story = variationsStory(
  GreenBasiliskSpinner,
  GREEN_BASILISK_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(GreenBasiliskSpinner, GREEN_BASILISK_INFO, "morphs");
