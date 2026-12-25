import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { AFRICAN_ELEPHANT_INFO, AfricanElephantSpinner } from "./african-elephant.js";

const meta = {
  ...speciesMeta(AFRICAN_ELEPHANT_INFO),
  title: "Mammals/AfricanElephant",
  component: AfricanElephantSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof AfricanElephantSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(AfricanElephantSpinner);

export const Behaviors: Story = variationsStory(
  AfricanElephantSpinner,
  AFRICAN_ELEPHANT_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  AfricanElephantSpinner,
  AFRICAN_ELEPHANT_INFO,
  "morphs",
  "Locales",
);
