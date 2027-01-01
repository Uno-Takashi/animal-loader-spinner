import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { FRESHWATER_ANGELFISH_INFO, FreshwaterAngelfishSpinner } from "./freshwater-angelfish.js";

const meta = {
  ...speciesMeta(FRESHWATER_ANGELFISH_INFO),
  title: "Fishes/FreshwaterAngelfish",
  component: FreshwaterAngelfishSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof FreshwaterAngelfishSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(FreshwaterAngelfishSpinner);

export const Behaviors: Story = variationsStory(
  FreshwaterAngelfishSpinner,
  FRESHWATER_ANGELFISH_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  FreshwaterAngelfishSpinner,
  FRESHWATER_ANGELFISH_INFO,
  "morphs",
);
