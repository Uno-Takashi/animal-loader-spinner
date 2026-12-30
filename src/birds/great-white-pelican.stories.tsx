import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { GREAT_WHITE_PELICAN_INFO, GreatWhitePelicanSpinner } from "./great-white-pelican.js";

const meta = {
  ...speciesMeta(GREAT_WHITE_PELICAN_INFO),
  title: "Birds/GreatWhitePelican",
  component: GreatWhitePelicanSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof GreatWhitePelicanSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(GreatWhitePelicanSpinner);

export const Behaviors: Story = variationsStory(
  GreatWhitePelicanSpinner,
  GREAT_WHITE_PELICAN_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  GreatWhitePelicanSpinner,
  GREAT_WHITE_PELICAN_INFO,
  "morphs",
  "NaturalForms",
);
