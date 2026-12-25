import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { ARMADILLO_LIZARD_INFO, ArmadilloLizardSpinner } from "./armadillo-lizard.js";

const meta = {
  ...speciesMeta(ARMADILLO_LIZARD_INFO),
  title: "Reptiles/ArmadilloLizard",
  component: ArmadilloLizardSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof ArmadilloLizardSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(ArmadilloLizardSpinner);

export const Behaviors: Story = variationsStory(
  ArmadilloLizardSpinner,
  ARMADILLO_LIZARD_INFO,
  "behaviors",
);
