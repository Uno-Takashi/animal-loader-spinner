import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { FRILLED_LIZARD_INFO, FrilledLizardSpinner } from "./frilled-lizard.js";

const meta = {
  ...speciesMeta(FRILLED_LIZARD_INFO),
  title: "Reptiles/FrilledLizard",
  component: FrilledLizardSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof FrilledLizardSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(FrilledLizardSpinner);

export const Behaviors: Story = variationsStory(
  FrilledLizardSpinner,
  FRILLED_LIZARD_INFO,
  "behaviors",
);
