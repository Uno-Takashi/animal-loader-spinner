import type { Meta, StoryObj } from "@storybook/react-vite";
import { spinnerArgs } from "../stories/argTypes.js";
import { Showcase as ShowcaseGrid } from "../stories/Showcase.js";
import { speciesArgTypes, speciesDocs } from "../stories/speciesDocs.js";
import { Variations } from "../stories/Variations.js";
import { UROMASTYX_INFO, UromastyxSpinner } from "./Uromastyx.js";

const meta = {
  title: "Spinners/Uromastyx",
  component: UromastyxSpinner,
  tags: ["autodocs"],
  argTypes: speciesArgTypes(UROMASTYX_INFO),
  args: spinnerArgs,
  parameters: {
    docs: { description: { component: speciesDocs(UROMASTYX_INFO) } },
  },
} satisfies Meta<typeof UromastyxSpinner>;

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
      Spinner={UromastyxSpinner}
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
      Spinner={UromastyxSpinner}
      info={UROMASTYX_INFO}
      show="behaviors"
      speedMultiplier={args.speedMultiplier}
    />
  ),
};

/** Lays out every available morph. */
export const Morphs: Story = {
  parameters: { layout: "fullscreen", controls: { disable: true } },
  render: (args) => (
    <Variations
      Spinner={UromastyxSpinner}
      info={UROMASTYX_INFO}
      show="morphs"
      speedMultiplier={args.speedMultiplier}
    />
  ),
};
