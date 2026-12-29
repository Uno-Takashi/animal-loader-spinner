import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { KOI_INFO, KoiSpinner } from "./koi.js";

const meta = {
  ...speciesMeta(KOI_INFO),
  title: "Fishes/Koi",
  component: KoiSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof KoiSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(KoiSpinner);

export const Behaviors: Story = variationsStory(KoiSpinner, KOI_INFO, "behaviors");

export const Morphs: Story = variationsStory(KoiSpinner, KOI_INFO, "morphs");
