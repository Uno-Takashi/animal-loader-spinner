import type { Meta, StoryObj } from "@storybook/react-vite";
import { spinnerArgs } from "../stories/argTypes.js";
import { Showcase as ShowcaseGrid } from "../stories/Showcase.js";
import { speciesArgTypes, speciesDocs } from "../stories/speciesDocs.js";
import { Variations } from "../stories/Variations.js";
import { BALL_PYTHON_INFO, BallPythonSpinner } from "./BallPython.js";

const meta = {
  title: "Spinners/BallPython",
  component: BallPythonSpinner,
  tags: ["autodocs"],
  argTypes: speciesArgTypes(BALL_PYTHON_INFO),
  args: spinnerArgs,
  parameters: {
    docs: { description: { component: speciesDocs(BALL_PYTHON_INFO) } },
  },
} satisfies Meta<typeof BallPythonSpinner>;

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
      Spinner={BallPythonSpinner}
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
      Spinner={BallPythonSpinner}
      info={BALL_PYTHON_INFO}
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
      Spinner={BallPythonSpinner}
      info={BALL_PYTHON_INFO}
      show="morphs"
      speedMultiplier={args.speedMultiplier}
    />
  ),
};
