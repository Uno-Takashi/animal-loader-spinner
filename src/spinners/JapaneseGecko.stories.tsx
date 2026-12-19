import type { Meta, StoryObj } from "@storybook/react-vite";
import { spinnerArgs } from "../stories/argTypes";
import { Showcase as ShowcaseGrid } from "../stories/Showcase";
import { speciesArgTypes, speciesDocs } from "../stories/speciesDocs";
import { Variations } from "../stories/Variations";
import { JAPANESE_GECKO_INFO, JapaneseGeckoSpinner } from "./JapaneseGecko";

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

/** 指定を操作して試す。 */
export const Playground: Story = {};

/** 白黒。 */
export const Mono: Story = { args: { variant: "mono" } };

/** カラー · 白黒 × 明るい背景 · 暗い背景。`behavior` を変えて見られる。 */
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

/** 選べる行動をすべて並べる。 */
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
