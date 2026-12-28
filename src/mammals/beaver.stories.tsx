import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { BEAVER_INFO, BeaverSpinner } from "./beaver.js";

const meta = {
  ...speciesMeta(BEAVER_INFO),
  title: "Mammals/Beaver",
  component: BeaverSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof BeaverSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(BeaverSpinner);

export const Behaviors: Story = variationsStory(BeaverSpinner, BEAVER_INFO, "behaviors");

export const Morphs: Story = variationsStory(BeaverSpinner, BEAVER_INFO, "morphs", "NaturalForms");
