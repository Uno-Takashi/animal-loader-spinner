import type { Meta, StoryObj } from "@storybook/react-vite";
import { spinnerArgs } from "../stories/argTypes";
import { Showcase as ShowcaseGrid } from "../stories/Showcase";
import { speciesArgTypes, speciesDocs } from "../stories/speciesDocs";
import { Variations } from "../stories/Variations";
import { VEILED_CHAMELEON_INFO, VeiledChameleonSpinner } from "./VeiledChameleon";

const meta = {
  title: "Spinners/VeiledChameleon",
  component: VeiledChameleonSpinner,
  tags: ["autodocs"],
  argTypes: speciesArgTypes(VEILED_CHAMELEON_INFO),
  args: spinnerArgs,
  parameters: {
    docs: { description: { component: speciesDocs(VEILED_CHAMELEON_INFO) } },
  },
} satisfies Meta<typeof VeiledChameleonSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 指定を操作して試す。 */
export const Playground: Story = {};

/** 白黒。 */
export const Mono: Story = { args: { variant: "mono" } };

/** カラー · 白黒 × 明るい背景 · 暗い背景。`behavior` と `morph` を変えて見られる。 */
export const Showcase: Story = {
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <ShowcaseGrid
      Spinner={VeiledChameleonSpinner}
      speedMultiplier={args.speedMultiplier}
      morph={args.morph}
      behavior={args.behavior}
    />
  ),
};

/** 選べる行動をすべて並べる。 */
export const Behaviors: Story = {
  parameters: { layout: "fullscreen", controls: { disable: true } },
  render: (args) => (
    <Variations
      Spinner={VeiledChameleonSpinner}
      info={VEILED_CHAMELEON_INFO}
      show="behaviors"
      speedMultiplier={args.speedMultiplier}
    />
  ),
};

/** 選べるモルフをすべて並べる。 */
export const Morphs: Story = {
  parameters: { layout: "fullscreen", controls: { disable: true } },
  render: (args) => (
    <Variations
      Spinner={VeiledChameleonSpinner}
      info={VEILED_CHAMELEON_INFO}
      show="morphs"
      speedMultiplier={args.speedMultiplier}
    />
  ),
};
