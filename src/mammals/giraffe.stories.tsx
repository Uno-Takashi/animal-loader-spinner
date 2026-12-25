import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { GIRAFFE_INFO, GiraffeSpinner } from "./giraffe.js";

const meta = {
  ...speciesMeta(GIRAFFE_INFO),
  title: "Mammals/Giraffe",
  component: GiraffeSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof GiraffeSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(GiraffeSpinner);

export const Behaviors: Story = variationsStory(GiraffeSpinner, GIRAFFE_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  GiraffeSpinner,
  GIRAFFE_INFO,
  "morphs",
  "NaturalForms",
);
