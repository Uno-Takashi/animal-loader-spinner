import type { Meta, StoryObj } from "@storybook/react-vite";
import { spinnerArgs } from "../stories/argTypes.js";
import { Showcase as ShowcaseGrid } from "../stories/Showcase.js";
import { speciesArgTypes, speciesDocs } from "../stories/speciesDocs.js";
import { Variations } from "../stories/Variations.js";
import { ARMADILLO_LIZARD_INFO, ArmadilloLizardSpinner } from "./ArmadilloLizard.js";

const meta = {
  title: "Spinners/ArmadilloLizard",
  component: ArmadilloLizardSpinner,
  tags: ["autodocs"],
  argTypes: speciesArgTypes(ARMADILLO_LIZARD_INFO),
  args: spinnerArgs,
  parameters: {
    docs: { description: { component: speciesDocs(ARMADILLO_LIZARD_INFO) } },
  },
} satisfies Meta<typeof ArmadilloLizardSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

/** Color and mono on light and dark backgrounds. */
export const Showcase: Story = {
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <ShowcaseGrid
      Spinner={ArmadilloLizardSpinner}
      speedMultiplier={args.speedMultiplier}
      morph={args.morph}
      behavior={args.behavior}
    />
  ),
};

/** Lays out every available behavior. */
export const Behaviors: Story = {
  parameters: { layout: "fullscreen", controls: { disable: true } },
  render: (args) => (
    <Variations
      Spinner={ArmadilloLizardSpinner}
      info={ARMADILLO_LIZARD_INFO}
      show="behaviors"
      speedMultiplier={args.speedMultiplier}
    />
  ),
};
