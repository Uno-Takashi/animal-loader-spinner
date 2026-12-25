import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { SHIBA_INU_INFO, ShibaInuSpinner } from "./shiba-inu.js";

const meta = {
  ...speciesMeta(SHIBA_INU_INFO),
  title: "Mammals/ShibaInu",
  component: ShibaInuSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof ShibaInuSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(ShibaInuSpinner);

export const Behaviors: Story = variationsStory(ShibaInuSpinner, SHIBA_INU_INFO, "behaviors");

export const Morphs: Story = variationsStory(ShibaInuSpinner, SHIBA_INU_INFO, "morphs");
