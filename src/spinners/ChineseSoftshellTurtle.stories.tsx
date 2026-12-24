import type { Meta, StoryObj } from "@storybook/react-vite";
import { spinnerArgs } from "../stories/argTypes.js";
import { Showcase as ShowcaseGrid } from "../stories/Showcase.js";
import { speciesArgTypes, speciesDocs } from "../stories/speciesDocs.js";
import { Variations } from "../stories/Variations.js";
import {
  CHINESE_SOFTSHELL_TURTLE_INFO,
  ChineseSoftshellTurtleSpinner,
} from "./ChineseSoftshellTurtle.js";

const meta = {
  title: "Spinners/ChineseSoftshellTurtle",
  component: ChineseSoftshellTurtleSpinner,
  tags: ["autodocs"],
  argTypes: speciesArgTypes(CHINESE_SOFTSHELL_TURTLE_INFO),
  args: spinnerArgs,
  parameters: {
    docs: { description: { component: speciesDocs(CHINESE_SOFTSHELL_TURTLE_INFO) } },
  },
} satisfies Meta<typeof ChineseSoftshellTurtleSpinner>;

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
      Spinner={ChineseSoftshellTurtleSpinner}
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
      Spinner={ChineseSoftshellTurtleSpinner}
      info={CHINESE_SOFTSHELL_TURTLE_INFO}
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
      Spinner={ChineseSoftshellTurtleSpinner}
      info={CHINESE_SOFTSHELL_TURTLE_INFO}
      show="morphs"
      speedMultiplier={args.speedMultiplier}
    />
  ),
};
