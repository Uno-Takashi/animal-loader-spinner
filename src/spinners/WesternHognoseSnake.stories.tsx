import type { Meta, StoryObj } from "@storybook/react-vite";
import { spinnerArgs } from "../stories/argTypes.js";
import { Showcase as ShowcaseGrid } from "../stories/Showcase.js";
import { speciesArgTypes, speciesDocs } from "../stories/speciesDocs.js";
import { Variations } from "../stories/Variations.js";
import { WESTERN_HOGNOSE_SNAKE_INFO, WesternHognoseSnakeSpinner } from "./WesternHognoseSnake.js";

const meta = {
  title: "Spinners/WesternHognoseSnake",
  component: WesternHognoseSnakeSpinner,
  tags: ["autodocs"],
  argTypes: speciesArgTypes(WESTERN_HOGNOSE_SNAKE_INFO),
  args: spinnerArgs,
  parameters: {
    docs: { description: { component: speciesDocs(WESTERN_HOGNOSE_SNAKE_INFO) } },
  },
} satisfies Meta<typeof WesternHognoseSnakeSpinner>;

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
      Spinner={WesternHognoseSnakeSpinner}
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
      Spinner={WesternHognoseSnakeSpinner}
      info={WESTERN_HOGNOSE_SNAKE_INFO}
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
      Spinner={WesternHognoseSnakeSpinner}
      info={WESTERN_HOGNOSE_SNAKE_INFO}
      show="morphs"
      speedMultiplier={args.speedMultiplier}
    />
  ),
};
