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

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(FrilledLizardSpinner, FRILLED_LIZARD_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  FrilledLizardSpinner,
  FRILLED_LIZARD_INFO,
  "behaviors",
);
