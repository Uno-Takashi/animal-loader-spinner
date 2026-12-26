import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { LEAFCUTTER_ANT_INFO, LeafcutterAntSpinner } from "./leafcutter-ant.js";

const meta = {
  ...speciesMeta(LEAFCUTTER_ANT_INFO),
  title: "Insects/LeafcutterAnt",
  component: LeafcutterAntSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof LeafcutterAntSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(LeafcutterAntSpinner);

export const Behaviors: Story = variationsStory(
  LeafcutterAntSpinner,
  LEAFCUTTER_ANT_INFO,
  "behaviors",
);
