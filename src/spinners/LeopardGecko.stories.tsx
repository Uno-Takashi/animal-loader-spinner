import type { Meta, StoryObj } from "@storybook/react-vite";
import { spinnerArgs } from "../stories/argTypes.js";
import { Showcase as ShowcaseGrid } from "../stories/Showcase.js";
import { speciesArgTypes, speciesDocs } from "../stories/speciesDocs.js";
import { Variations } from "../stories/Variations.js";
import { LEOPARD_GECKO_INFO, LeopardGeckoSpinner } from "./LeopardGecko.js";

const meta = {
  title: "Spinners/LeopardGecko",
  component: LeopardGeckoSpinner,
  tags: ["autodocs"],
  argTypes: speciesArgTypes(LEOPARD_GECKO_INFO),
  args: spinnerArgs,
  parameters: {
    docs: { description: { component: speciesDocs(LEOPARD_GECKO_INFO) } },
  },
} satisfies Meta<typeof LeopardGeckoSpinner>;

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
      Spinner={LeopardGeckoSpinner}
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
      Spinner={LeopardGeckoSpinner}
      info={LEOPARD_GECKO_INFO}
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
      Spinner={LeopardGeckoSpinner}
      info={LEOPARD_GECKO_INFO}
      show="morphs"
      speedMultiplier={args.speedMultiplier}
    />
  ),
};
