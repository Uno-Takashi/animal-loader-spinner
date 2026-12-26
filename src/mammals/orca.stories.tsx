import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { ORCA_INFO, OrcaSpinner } from "./orca.js";

const meta = {
  ...speciesMeta(ORCA_INFO),
  title: "Mammals/Orca",
  component: OrcaSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof OrcaSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(OrcaSpinner);

export const Behaviors: Story = variationsStory(OrcaSpinner, ORCA_INFO, "behaviors");

export const Morphs: Story = variationsStory(OrcaSpinner, ORCA_INFO, "morphs", "NaturalForms");
