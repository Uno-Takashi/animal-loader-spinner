import type { Meta, StoryObj } from "@storybook/react-vite";
import { spinnerArgs } from "../stories/argTypes.js";
import { Showcase as ShowcaseGrid } from "../stories/Showcase.js";
import { speciesArgTypes, speciesDocs } from "../stories/speciesDocs.js";
import { Variations } from "../stories/Variations.js";
import {
  ALDABRA_GIANT_TORTOISE_INFO,
  AldabraGiantTortoiseSpinner,
} from "./AldabraGiantTortoise.js";

const meta = {
  title: "Spinners/AldabraGiantTortoise",
  component: AldabraGiantTortoiseSpinner,
  tags: ["autodocs"],
  argTypes: speciesArgTypes(ALDABRA_GIANT_TORTOISE_INFO),
  args: spinnerArgs,
  parameters: {
    docs: { description: { component: speciesDocs(ALDABRA_GIANT_TORTOISE_INFO) } },
  },
} satisfies Meta<typeof AldabraGiantTortoiseSpinner>;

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
      Spinner={AldabraGiantTortoiseSpinner}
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
      Spinner={AldabraGiantTortoiseSpinner}
      info={ALDABRA_GIANT_TORTOISE_INFO}
      show="behaviors"
      speedMultiplier={args.speedMultiplier}
    />
  ),
};
