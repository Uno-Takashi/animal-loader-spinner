import type { Meta, StoryObj } from "@storybook/react-vite";
import { spinnerArgs, spinnerArgTypes } from "./argTypes.js";
import { EGG_BEHAVIORS, EGG_MORPHS, EggSpinner } from "./fixtures/EggSpinner.js";
import { Showcase as ShowcaseGrid } from "./Showcase.js";

// Tries the common props (specs/001-spinner-core) with sample artwork (an egg) that does not
// depend on any species. The egg is not published. The per-species spinners are under "Spinners".

const meta = {
  title: "Core/Common props",
  component: EggSpinner,
  tags: ["autodocs"],
  argTypes: {
    ...spinnerArgTypes,
    behavior: {
      control: "select",
      options: [...EGG_BEHAVIORS],
      description: "Behavior (the kind of animation). Each species defines the names you can pick.",
    },
    morph: {
      control: "select",
      options: [...EGG_MORPHS],
      description:
        "Morph (a color and pattern variety). Each species defines the names you can pick.",
    },
  },
  args: spinnerArgs,
  parameters: {
    docs: {
      description: {
        component: [
          "Every spinner accepts the same props. Here you can try them with sample artwork that does not depend on any species (an egg, which is not published).",
          "",
          "`loading`, `color`, `size`, and `speedMultiplier` have the same names and meanings as in react-spinners, and `secondaryColor` as in react-loader-spinner.",
          "Any other attribute (`className`, `style`, `data-*`, `aria-*`) is passed to the outer `span[role=status]`.",
          "",
          "Each species defines the names you can pick for `behavior` and `morph`. The egg's are made up to show how the mechanism works.",
        ].join("\n"),
      },
    },
  },
} satisfies Meta<typeof EggSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/**
 * Mono. By default it draws in the surrounding text color, and the cut-outs are `Canvas` (the
 * background color that follows the page's `color-scheme`).
 */
export const Mono: Story = { args: { variant: "mono" } };

/** Twice the speed. */
export const Fast: Story = { args: { speedMultiplier: 2 } };

/**
 * Color and mono on light and dark backgrounds. The same layout as the images and videos
 * attached to PRs.
 */
export const Showcase: Story = {
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <ShowcaseGrid
      Spinner={EggSpinner}
      speedMultiplier={args.speedMultiplier}
      morph={args.morph}
      behavior={args.behavior}
    />
  ),
};
