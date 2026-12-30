import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { DOMESTIC_GOAT_INFO, DomesticGoatSpinner } from "./domestic-goat.js";

const meta = {
  ...speciesMeta(DOMESTIC_GOAT_INFO),
  title: "Mammals/DomesticGoat",
  component: DomesticGoatSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof DomesticGoatSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(DomesticGoatSpinner);

export const Behaviors: Story = variationsStory(
  DomesticGoatSpinner,
  DOMESTIC_GOAT_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(DomesticGoatSpinner, DOMESTIC_GOAT_INFO, "morphs");
