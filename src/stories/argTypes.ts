import type { ArgTypes } from "@storybook/react-vite";
import type { ReptileSpinnerProps } from "../core/types";

/** 共通の指定の操作（controls）。すべてのスピナーの story が使う。 */
export const spinnerArgTypes = {
  loading: {
    control: "boolean",
    description: "偽なら何も描画しない。",
    table: { defaultValue: { summary: "true" } },
  },
  size: {
    control: { type: "range", min: 16, max: 256, step: 4 },
    description: "正方形の 1 辺。数値は px、文字列は CSS の長さ。",
    table: { defaultValue: { summary: "64" } },
  },
  variant: {
    control: "inline-radio",
    options: ["color", "mono"],
    description: "カラー（種の自然な体色）か、白黒（1 色のシルエットと抜き）。",
    table: { defaultValue: { summary: "color" } },
  },
  color: {
    control: "color",
    description: "白黒: 描く色（既定は文字色）。カラー: 体の主な色を置き換える。",
  },
  secondaryColor: {
    control: "color",
    description: "白黒: 抜きの色（既定は Canvas）。カラー: 2 つ目の色（斑紋など）を置き換える。",
  },
  speedMultiplier: {
    control: { type: "range", min: 0.25, max: 3, step: 0.25 },
    description: "動きの速さの倍率。",
    table: { defaultValue: { summary: "1" } },
  },
  label: {
    control: "text",
    description: "支援技術が読むラベル。",
    table: { defaultValue: { summary: "Loading…" } },
  },
} satisfies ArgTypes<ReptileSpinnerProps>;

/** story の既定の指定。カタログでは見やすいよう、既定より大きく出す。 */
export const spinnerArgs = {
  loading: true,
  size: 160,
  variant: "color",
  speedMultiplier: 1,
  label: "Loading…",
} satisfies ReptileSpinnerProps;
