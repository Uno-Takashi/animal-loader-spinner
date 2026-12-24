import type { Meta, StoryObj } from "@storybook/react-vite";
import { spinnerArgs } from "../stories/argTypes.js";
import { Showcase as ShowcaseGrid } from "../stories/Showcase.js";
import { speciesArgTypes, speciesDocs } from "../stories/speciesDocs.js";
import { Variations } from "../stories/Variations.js";
import { SALTWATER_CROCODILE_INFO, SaltwaterCrocodileSpinner } from "./SaltwaterCrocodile.js";

const meta = {
  title: "Spinners/SaltwaterCrocodile",
  component: SaltwaterCrocodileSpinner,
  tags: ["autodocs"],
  argTypes: speciesArgTypes(SALTWATER_CROCODILE_INFO),
  args: spinnerArgs,
  parameters: {
    docs: { description: { component: speciesDocs(SALTWATER_CROCODILE_INFO) } },
  },
} satisfies Meta<typeof SaltwaterCrocodileSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

/**
 * Color and mono on light and dark backgrounds. You can change `behavior` and `morph` to see
 * each one.
 */
export const Showcase: Story = {
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <ShowcaseGrid
      Spinner={SaltwaterCrocodileSpinner}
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
      Spinner={SaltwaterCrocodileSpinner}
      info={SALTWATER_CROCODILE_INFO}
      show="behaviors"
      speedMultiplier={args.speedMultiplier}
    />
  ),
};
