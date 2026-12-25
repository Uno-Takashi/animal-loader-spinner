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

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(ArmadilloLizardSpinner, ARMADILLO_LIZARD_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  ArmadilloLizardSpinner,
  ARMADILLO_LIZARD_INFO,
  "behaviors",
);
