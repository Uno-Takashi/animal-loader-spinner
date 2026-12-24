import type { Meta, StoryObj } from "@storybook/react-vite";
import { spinnerArgs } from "../stories/argTypes.js";
import { Showcase as ShowcaseGrid } from "../stories/Showcase.js";
import { speciesArgTypes, speciesDocs } from "../stories/speciesDocs.js";
import { Variations } from "../stories/Variations.js";
import { FRILLED_LIZARD_INFO, FrilledLizardSpinner } from "./FrilledLizard.js";

const meta = {
  title: "Spinners/FrilledLizard",
  component: FrilledLizardSpinner,
  tags: ["autodocs"],
  argTypes: speciesArgTypes(FRILLED_LIZARD_INFO),
  args: spinnerArgs,
  parameters: {
    docs: { description: { component: speciesDocs(FRILLED_LIZARD_INFO) } },
  },
} satisfies Meta<typeof FrilledLizardSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

/**
 * Color and mono on light and dark backgrounds. You can change `behavior` to see each one (there
 * is only the one wild-type morph).
 */
export const Showcase: Story = {
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <ShowcaseGrid
      Spinner={FrilledLizardSpinner}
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
      Spinner={FrilledLizardSpinner}
      info={FRILLED_LIZARD_INFO}
      show="behaviors"
      speedMultiplier={args.speedMultiplier}
    />
  ),
};
