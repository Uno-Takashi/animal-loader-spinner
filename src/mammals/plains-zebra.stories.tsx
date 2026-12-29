import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { PLAINS_ZEBRA_INFO, PlainsZebraSpinner } from "./plains-zebra.js";

const meta = {
  ...speciesMeta(PLAINS_ZEBRA_INFO),
  title: "Mammals/PlainsZebra",
  component: PlainsZebraSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof PlainsZebraSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(PlainsZebraSpinner);

export const Behaviors: Story = variationsStory(PlainsZebraSpinner, PLAINS_ZEBRA_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  PlainsZebraSpinner,
  PLAINS_ZEBRA_INFO,
  "morphs",
  "NaturalForms",
);
