import type { Meta, StoryObj } from "@storybook/react-vite";
import { spinnerArgs } from "../stories/argTypes.js";
import { Showcase as ShowcaseGrid } from "../stories/Showcase.js";
import { speciesArgTypes, speciesDocs } from "../stories/speciesDocs.js";
import { Variations } from "../stories/Variations.js";
import { PANTHER_CHAMELEON_INFO, PantherChameleonSpinner } from "./PantherChameleon.js";

const meta = {
  title: "Spinners/PantherChameleon",
  component: PantherChameleonSpinner,
  tags: ["autodocs"],
  argTypes: speciesArgTypes(PANTHER_CHAMELEON_INFO),
  args: spinnerArgs,
  parameters: {
    docs: { description: { component: speciesDocs(PANTHER_CHAMELEON_INFO) } },
  },
} satisfies Meta<typeof PantherChameleonSpinner>;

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
      Spinner={PantherChameleonSpinner}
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
      Spinner={PantherChameleonSpinner}
      info={PANTHER_CHAMELEON_INFO}
      show="behaviors"
      speedMultiplier={args.speedMultiplier}
    />
  ),
};

/** Lays out every available morph (the locales). */
export const Morphs: Story = {
  parameters: { layout: "fullscreen", controls: { disable: true } },
  render: (args) => (
    <Variations
      Spinner={PantherChameleonSpinner}
      info={PANTHER_CHAMELEON_INFO}
      show="morphs"
      speedMultiplier={args.speedMultiplier}
    />
  ),
};
