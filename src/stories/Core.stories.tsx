import type { Meta, StoryObj } from "@storybook/react-vite";
import { spinnerArgs, spinnerArgTypes } from "./argTypes";
import { EGG_BEHAVIORS, EGG_MORPHS, EggSpinner } from "./fixtures/EggSpinner";
import { Showcase as ShowcaseGrid } from "./Showcase";

// 共通の指定（specs/001-spinner-core）を、種に依らない見本の絵（卵）で試す。
// 卵は公開していない。種ごとのスピナーは「Spinners」にある。

const meta = {
  title: "Core/Common props",
  component: EggSpinner,
  tags: ["autodocs"],
  argTypes: {
    ...spinnerArgTypes,
    behavior: {
      control: "select",
      options: [...EGG_BEHAVIORS],
      description: "行動（アニメーションの種類）。種ごとに選べる名前が決まっている。",
    },
    morph: {
      control: "select",
      options: [...EGG_MORPHS],
      description: "モルフ（品種の色と模様）。種ごとに選べる名前が決まっている。",
    },
  },
  args: spinnerArgs,
  parameters: {
    docs: {
      description: {
        component: [
          "すべてのスピナーが同じ指定を受ける。ここでは、種に依らない見本の絵（卵。公開していない）で試せる。",
          "",
          "`loading` · `color` · `size` · `speedMultiplier` は react-spinners と、`secondaryColor` は react-loader-spinner と同じ名前 · 同じ意味。",
          "そのほかの属性（`className` · `style` · `data-*` · `aria-*`）は外側の `span[role=status]` に渡る。",
          "",
          "`behavior`（行動）と `morph`（モルフ）は、種ごとに選べる名前が決まっている。ここの卵のものは、仕組みを見せるための架空のもの。",
        ].join("\n"),
      },
    },
  },
} satisfies Meta<typeof EggSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 指定を操作して試す。 */
export const Playground: Story = {};

/** 白黒。既定では周りの文字色で描き、抜きは `Canvas`（ページの `color-scheme` に従う背景色）。 */
export const Mono: Story = { args: { variant: "mono" } };

/** 2 倍の速さ。 */
export const Fast: Story = { args: { speedMultiplier: 2 } };

/** カラー · 白黒 × 明るい背景 · 暗い背景。PR に付ける画像 · 動画と同じ構図。 */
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
