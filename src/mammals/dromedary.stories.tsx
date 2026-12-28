import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { DROMEDARY_INFO, DromedarySpinner } from "./dromedary.js";

const meta = {
  ...speciesMeta(DROMEDARY_INFO),
  title: "Mammals/Dromedary",
  component: DromedarySpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof DromedarySpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(DromedarySpinner);

export const Behaviors: Story = variationsStory(DromedarySpinner, DROMEDARY_INFO, "behaviors");

export const Morphs: Story = variationsStory(DromedarySpinner, DROMEDARY_INFO, "morphs");
