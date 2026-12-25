import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { TIGER_INFO, TigerSpinner } from "./tiger.js";

const meta = {
  ...speciesMeta(TIGER_INFO),
  title: "Mammals/Tiger",
  component: TigerSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof TigerSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(TigerSpinner);

export const Behaviors: Story = variationsStory(TigerSpinner, TIGER_INFO, "behaviors");

export const Morphs: Story = variationsStory(TigerSpinner, TIGER_INFO, "morphs", "NaturalForms");
