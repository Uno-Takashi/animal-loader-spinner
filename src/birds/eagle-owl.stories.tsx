import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { EAGLE_OWL_INFO, EagleOwlSpinner } from "./eagle-owl.js";

const meta = {
  ...speciesMeta(EAGLE_OWL_INFO),
  title: "Birds/EagleOwl",
  component: EagleOwlSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof EagleOwlSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(EagleOwlSpinner);

export const Behaviors: Story = variationsStory(EagleOwlSpinner, EAGLE_OWL_INFO, "behaviors");

export const Morphs: Story = variationsStory(EagleOwlSpinner, EAGLE_OWL_INFO, "morphs", "Locales");
