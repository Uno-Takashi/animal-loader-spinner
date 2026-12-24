import type { Meta, StoryObj } from "@storybook/react-vite";
import { spinnerArgs } from "../stories/argTypes.js";
import { Showcase as ShowcaseGrid } from "../stories/Showcase.js";
import { speciesArgTypes, speciesDocs } from "../stories/speciesDocs.js";
import { Variations } from "../stories/Variations.js";
import { JAPANESE_GECKO_INFO, JapaneseGeckoSpinner } from "./JapaneseGecko.js";

const meta = {
  title: "Spinners/JapaneseGecko",
  component: JapaneseGeckoSpinner,
  tags: ["autodocs"],
  argTypes: speciesArgTypes(JAPANESE_GECKO_INFO),
  args: spinnerArgs,
  parameters: {
    docs: { description: { component: speciesDocs(JAPANESE_GECKO_INFO) } },
  },
} satisfies Meta<typeof JapaneseGeckoSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

/** Color and mono on light and dark backgrounds. You can change `behavior` to see each one. */
export const Showcase: Story = {
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <ShowcaseGrid
      Spinner={JapaneseGeckoSpinner}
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
      Spinner={JapaneseGeckoSpinner}
      info={JAPANESE_GECKO_INFO}
      show="behaviors"
      speedMultiplier={args.speedMultiplier}
    />
  ),
};
