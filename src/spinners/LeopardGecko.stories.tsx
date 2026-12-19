import type { Meta, StoryObj } from "@storybook/react-vite";
import { spinnerArgs, spinnerArgTypes } from "../stories/argTypes";
import { Showcase as ShowcaseGrid } from "../stories/Showcase";
import { speciesDocs } from "../stories/speciesDocs";
import { LEOPARD_GECKO_INFO, LeopardGeckoSpinner } from "./LeopardGecko";

const meta = {
  title: "Spinners/LeopardGecko",
  component: LeopardGeckoSpinner,
  tags: ["autodocs"],
  argTypes: spinnerArgTypes,
  args: spinnerArgs,
  parameters: {
    docs: { description: { component: speciesDocs(LEOPARD_GECKO_INFO) } },
  },
} satisfies Meta<typeof LeopardGeckoSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 指定を操作して試す。 */
export const Playground: Story = {};

/** 白黒。 */
export const Mono: Story = { args: { variant: "mono" } };

/** カラー · 白黒 × 明るい背景 · 暗い背景。 */
export const Showcase: Story = {
  parameters: { layout: "fullscreen", controls: { disable: true } },
  render: (args) => (
    <ShowcaseGrid Spinner={LeopardGeckoSpinner} speedMultiplier={args.speedMultiplier} />
  ),
};
