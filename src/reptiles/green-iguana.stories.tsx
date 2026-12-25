import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { GREEN_IGUANA_INFO, GreenIguanaSpinner } from "./green-iguana.js";

const meta = {
  ...speciesMeta(GREEN_IGUANA_INFO),
  title: "Reptiles/GreenIguana",
  component: GreenIguanaSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof GreenIguanaSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(GreenIguanaSpinner);

export const Behaviors: Story = variationsStory(GreenIguanaSpinner, GREEN_IGUANA_INFO, "behaviors");

export const Morphs: Story = variationsStory(GreenIguanaSpinner, GREEN_IGUANA_INFO, "morphs");
