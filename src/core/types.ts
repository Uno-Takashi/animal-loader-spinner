import type { HTMLAttributes } from "react";

/** 表示の種類。カラー（種の自然な体色）か、白黒（1 色のシルエットと抜き）。 */
export type SpinnerVariant = "color" | "mono";

/**
 * すべてのスピナーが受ける指定。
 *
 * `loading` · `color` · `size` · `speedMultiplier` は react-spinners と、`secondaryColor` は
 * react-loader-spinner と同じ名前 · 同じ意味。そのほかの属性は外側の `span` に渡る。
 */
export interface ReptileSpinnerProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "color" | "children"
> {
  /** 偽なら何も描画しない。既定は `true`。 */
  loading?: boolean;
  /** 正方形の 1 辺。数値は px、文字列は CSS の長さ。既定は `64`。 */
  size?: number | string;
  /** カラーか白黒。既定は `"color"`。 */
  variant?: SpinnerVariant;
  /** 白黒: 描く色（既定は `currentColor`）。カラー: 体の主な色を置き換える。 */
  color?: string;
  /** 白黒: 抜きの色（既定は `Canvas`）。カラー: 2 つ目の色（斑紋など）を置き換える。 */
  secondaryColor?: string;
  /** 動きの速さの倍率。既定は `1`。 */
  speedMultiplier?: number;
  /** 支援技術が読むラベル。既定は `"Loading…"`。 */
  label?: string;
}

/**
 * 種ごとの配色。トークン（体 · 斑紋 · 眼など）の名前は種が決める。
 * 外側の要素に `--rs-<トークン>` として渡り、絵は `var(--rs-<トークン>)` で塗る。
 */
export interface Palette<Token extends string = string> {
  /** カラーのときの各トークンの色。 */
  color: Record<Token, string>;
  /** 白黒のときの各トークンの割り当て。インク（描く色）か、紙（抜きの色）。 */
  mono: Record<Token, "ink" | "paper">;
  /** カラーのとき、`color` の指定が置き換えるトークン。 */
  primary: Token;
  /** カラーのとき、`secondaryColor` の指定が置き換えるトークン。 */
  secondary: Token;
}

/** 種のメタデータ。動きに取り込んだ行動の説明を持つ。各種のファイルが `<種>_INFO` として持つ。 */
export interface SpeciesInfo {
  /** 識別子（kebab-case）。`data-species` と `ReptileSpinner` の `species` に使う。 */
  id: string;
  /** 和名。 */
  nameJa: string;
  /** 英名。 */
  nameEn: string;
  /** 学名。 */
  scientificName: string;
  /** 動きに取り込んだ主題の行動（日本語）。 */
  behaviorJa: string;
  /** 動きに取り込んだ主題の行動（英語）。 */
  behaviorEn: string;
  /** 種ごとの仕様のディレクトリ名（`specs/` の下）。 */
  spec: string;
}
