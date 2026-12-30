import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { KING_COBRA_INFO, KingCobraSpinner } from "./king-cobra.js";

const meta = {
  ...speciesMeta(KING_COBRA_INFO),
  title: "Reptiles/KingCobra",
  component: KingCobraSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof KingCobraSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(KingCobraSpinner);

export const Behaviors: Story = variationsStory(KingCobraSpinner, KING_COBRA_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  KingCobraSpinner,
  KING_COBRA_INFO,
  "morphs",
  "NaturalForms",
);
