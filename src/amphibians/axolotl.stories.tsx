import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { AXOLOTL_INFO, AxolotlSpinner } from "./axolotl.js";

const meta = {
  ...speciesMeta(AXOLOTL_INFO),
  title: "Amphibians/Axolotl",
  component: AxolotlSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof AxolotlSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(AxolotlSpinner);

export const Behaviors: Story = variationsStory(AxolotlSpinner, AXOLOTL_INFO, "behaviors");

export const Morphs: Story = variationsStory(AxolotlSpinner, AXOLOTL_INFO, "morphs");
