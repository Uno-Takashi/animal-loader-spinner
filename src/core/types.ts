import type { HTMLAttributes } from "react";

/** 表示の種類。カラー（種の自然な体色）か、白黒（1 色のシルエットと抜き）。 */
export type SpinnerVariant = "color" | "mono";

/**
 * すべてのスピナーが受ける指定。
 *
 * `loading` · `color` · `size` · `speedMultiplier` は react-spinners と、`secondaryColor` は
 * react-loader-spinner と同じ名前 · 同じ意味。そのほかの属性は外側の `span` に渡る。
 *
 * `Morph` と `Behavior` は種ごとに決まる（種ごとの部品が、その種のモルフと行動の名前に絞る）。
 */
export interface ReptileSpinnerProps<
  Morph extends string = string,
  Behavior extends string = string,
> extends Omit<HTMLAttributes<HTMLSpanElement>, "color" | "children"> {
  /** 偽なら何も描画しない。既定は `true`。 */
  loading?: boolean;
  /** 正方形の 1 辺。数値は px、文字列は CSS の長さ。既定は `64`。 */
  size?: number | string;
  /** カラーか白黒。既定は `"color"`。 */
  variant?: SpinnerVariant;
  /** モルフ（品種の色と模様）。既定は、その種の最初のモルフ（野生型か、最も一般的なもの）。 */
  morph?: Morph;
  /** 行動（アニメーションの種類）。既定は、その種の最初の行動。 */
  behavior?: Behavior;
  /** 白黒: 描く色（既定は `currentColor`）。カラー: 体の主な色を置き換える。 */
  color?: string;
  /** 白黒: 抜きの色（既定は `Canvas`）。カラー: 2 つ目の色（斑紋など）を置き換える。 */
  secondaryColor?: string;
  /** 動きの速さの倍率。既定は `1`。 */
  speedMultiplier?: number;
  /** 支援技術が読むラベル。既定は `"Loading…"`。 */
  label?: string;
}

/** モルフごとの、配色の差分。書いたトークンだけを置き換える。 */
export interface MorphPalette<Token extends string = string> {
  /** カラーのときに置き換える色。 */
  color?: Partial<Record<Token, string>>;
  /** 白黒のときに置き換える割り当て（模様を消すモルフは、斑を `ink` にする）。 */
  mono?: Partial<Record<Token, "ink" | "paper">>;
}

/**
 * 種ごとの配色。トークン（体 · 斑紋 · 眼など）の名前は種が決める。
 * 外側の要素に `--rs-<トークン>` として渡り、絵は `var(--rs-<トークン>)` で塗る。
 */
export interface Palette<Token extends string = string> {
  /** カラーのときの各トークンの色（既定のモルフ）。 */
  color: Record<Token, string>;
  /** 白黒のときの各トークンの割り当て。インク（描く色）か、紙（抜きの色）。 */
  mono: Record<Token, "ink" | "paper">;
  /** カラーのとき、`color` の指定が置き換えるトークン。 */
  primary: Token;
  /** カラーのとき、`secondaryColor` の指定が置き換えるトークン。 */
  secondary: Token;
  /** 既定以外のモルフの、配色の差分。キーはモルフの識別子。 */
  morphs?: Record<string, MorphPalette<Token>>;
}

/** 行動（アニメーションの種類）のメタデータ。 */
export interface BehaviorInfo {
  /** 識別子（kebab-case）。`behavior` に渡す値。 */
  id: string;
  /** 名前（日本語）。 */
  nameJa: string;
  /** 名前（英語）。 */
  nameEn: string;
  /** この行動の説明（日本語）。その種で観察される行動として書く。 */
  descriptionJa: string;
  /** この行動の説明（英語）。 */
  descriptionEn: string;
  /** 1 周期の長さ（秒。等倍のとき）。この行動のすべての動きの周期は、この約数。 */
  cycleSeconds: number;
}

/** モルフ（品種の色と模様）のメタデータ。 */
export interface MorphInfo {
  /** 識別子（kebab-case）。`morph` に渡す値。 */
  id: string;
  /** 名前（日本語）。 */
  nameJa: string;
  /** 名前（英語）。 */
  nameEn: string;
}

/** 種のメタデータ。各種のファイルが `<種>_INFO` として持つ。 */
export interface SpeciesInfo {
  /** 識別子（kebab-case）。`data-species` と `ReptileSpinner` の `species` に使う。 */
  id: string;
  /** 和名。 */
  nameJa: string;
  /** 英名。 */
  nameEn: string;
  /** 学名。 */
  scientificName: string;
  /** 選べる行動（アニメーション）。1 つ以上。最初が既定。 */
  behaviors: readonly BehaviorInfo[];
  /** 選べるモルフ。1 つ以上。最初が既定（野生型か、最も一般的なもの）。 */
  morphs: readonly MorphInfo[];
  /** 種ごとの仕様のディレクトリ名（`specs/` の下）。 */
  spec: string;
}
