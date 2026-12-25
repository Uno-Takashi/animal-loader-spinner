import type { AnimalGroup } from "../core/groups.js";
import type { BehaviorInfo, MorphInfo, SpeciesInfo } from "../core/types.js";

// Every text of the catalog, in each of its languages (FR-047). What describes a species comes from its
// metadata; the rest is here. A text missing in a language is a type error.

/** The languages of the catalog, as the toolbar shows them. The first is the default. */
export const LOCALES = { en: "English", ja: "日本語" } as const;
export type Locale = keyof typeof LOCALES;
export const DEFAULT_LOCALE: Locale = "en";

/** The language with that code, or the default for anything else (a mistyped URL). */
export function toLocale(value: unknown): Locale {
  return typeof value === "string" && Object.hasOwn(LOCALES, value)
    ? (value as Locale)
    : DEFAULT_LOCALE;
}

const en = {
  groups: { reptiles: "Reptiles" } satisfies Record<AnimalGroup, string>,
  /** Pages and stories, by the name they have in the sidebar. */
  names: {
    Gallery: "Gallery",
    "All Species": "All species",
    Small: "Small sizes",
    Core: "Core",
    "Common props": "Common props",
    Docs: "Docs",
    Playground: "Playground",
    Mono: "Mono",
    Fast: "Fast",
    Showcase: "Showcase",
    Behaviors: "Behaviors",
    Morphs: "Morphs",
  },
  /** The description of a story on its Docs page. */
  stories: {
    Playground: "Try the props with the controls.",
    Mono: "Drawn in the surrounding text color; the cut-outs are in the background color (`Canvas`).",
    Fast: "Twice the speed.",
    Showcase: "Color and mono on light and dark backgrounds.",
    Behaviors: "Every available behavior, in color and in mono.",
    Morphs: "Every available morph.",
    LifeStages:
      'Every available life stage. The "morphs" of this species are life stages, not breeds.',
    Locales: 'Every available locale. The "morphs" of this species are regional forms, not breeds.',
  },
  /** The description of a prop in the table of controls. */
  props: {
    loading: "Renders nothing when false.",
    size: "Side of the square. Numbers are px; strings are CSS lengths (a positive number with `%` or a CSS length unit other than `lh`, or a `calc()`, `min()`, `max()`, `clamp()` or `var()` expression). Anything else gives the default.",
    variant:
      "Color (the species' natural body colors) or mono (a one-color silhouette with cut-outs).",
    color:
      "Mono: the drawing color (defaults to the text color). Color: replaces the main body color.",
    secondaryColor:
      "Mono: the cut-out color (defaults to Canvas). Color: replaces the second color (markings and the like).",
    speedMultiplier: "Speed multiplier for the motion.",
    label: "Label read by assistive technology.",
    behavior: "Behavior (the kind of animation). Each species has its own names.",
    morph: "Morph (a color and pattern variety). Each species has its own names.",
  },
  core: [
    "Every spinner accepts the same props. Here you can try them with sample artwork that does not depend on any species (an egg, which is not published).",
    "",
    "`loading`, `color`, `size`, and `speedMultiplier` have the same names and meanings as in react-spinners, and `secondaryColor` as in react-loader-spinner.",
    "Any other attribute (`className`, `style`, `data-*`, `aria-*`) is passed to the outer `span[role=status]`.",
    "",
    "Each species defines the names you can pick for `behavior` and `morph`. The egg's are made up to show how the mechanism works.",
  ].join("\n"),
  behaviors: "Behaviors",
  morphs: "Morphs",
  byDefault: "default",
  scientificName: "Scientific name",
  importHeading: "Import",
  spec: "Spec (appearance, motion, what must not be drawn, sources; in English)",
  color: "color",
  mono: "mono",
  light: "light",
  dark: "dark",
  /** Between a name and what it says. */
  colon: ": ",
};

export type Messages = typeof en;

const ja: Messages = {
  groups: { reptiles: "爬虫類" },
  names: {
    Gallery: "ギャラリー",
    "All Species": "すべての種",
    Small: "小さいサイズ",
    Core: "共通",
    "Common props": "共通の props",
    Docs: "解説",
    Playground: "プレイグラウンド",
    Mono: "モノクロ",
    Fast: "2倍速",
    Showcase: "ショーケース",
    Behaviors: "動きの一覧",
    Morphs: "モルフの一覧",
  },
  stories: {
    Playground: "コントロールで props を試せます。",
    Mono: "周囲の文字色で描き、切り抜きは背景色（`Canvas`）になります。",
    Fast: "2倍の速さです。",
    Showcase: "カラーとモノクロを、明るい背景と暗い背景に並べています。",
    Behaviors: "選べる動きを、カラーとモノクロですべて並べています。",
    Morphs: "選べるモルフをすべて並べています。",
    LifeStages:
      "選べる成長段階をすべて並べています。この種の「モルフ」は、品種ではなく成長段階です。",
    Locales:
      "選べる産地をすべて並べています。この種の「モルフ」は、品種ではなく地域ごとの色彩です。",
  },
  props: {
    loading: "false のときは何も描画しません。",
    size: "正方形の一辺です。数値は px、文字列は CSS の長さです（`%` か `lh` 以外の長さの単位が付いた正の数、または `calc()`、`min()`、`max()`、`clamp()`、`var()` の式）。それ以外は既定値になります。",
    variant: "color（その種の自然な体色）か mono（切り抜きのある単色のシルエット）です。",
    color: "mono では描く色（既定は文字色）、color では体の主な色を置き換えます。",
    secondaryColor:
      "mono では切り抜きの色（既定は Canvas）、color では2番目の色（模様など）を置き換えます。",
    speedMultiplier: "動きの速さの倍率です。",
    label: "支援技術が読み上げるラベルです。",
    behavior: "動きの種類です。選べる名前は種ごとに異なります。",
    morph: "モルフ（色と模様の品種）です。選べる名前は種ごとに異なります。",
  },
  core: [
    "どのスピナーも同じ props を受け取ります。ここでは、特定の種によらない見本の絵（卵。パッケージには含まれません）で試せます。",
    "",
    "`loading`、`color`、`size`、`speedMultiplier` は react-spinners と、`secondaryColor` は react-loader-spinner と同じ名前と意味です。",
    "それ以外の属性（`className`、`style`、`data-*`、`aria-*`）は、外側の `span[role=status]` に渡します。",
    "",
    "`behavior` と `morph` で選べる名前は種ごとに決まっています。卵の名前は、仕組みを見せるための架空のものです。",
  ].join("\n"),
  behaviors: "動き",
  morphs: "モルフ",
  byDefault: "既定",
  scientificName: "学名",
  importHeading: "インポート",
  spec: "仕様書（見た目、動き、描いてはいけないもの、出典。英語）",
  color: "カラー",
  mono: "モノクロ",
  light: "明るい背景",
  dark: "暗い背景",
  colon: "：",
};

export const MESSAGES: Record<Locale, Messages> = { en, ja };

/** The name of a species, a behavior or a morph in that language. */
export const nameIn = (locale: Locale, item: SpeciesInfo | BehaviorInfo | MorphInfo) =>
  locale === "ja" ? item.nameJa : item.nameEn;

/** The description of a behavior in that language. */
export const descriptionIn = (locale: Locale, behavior: BehaviorInfo) =>
  locale === "ja" ? behavior.descriptionJa : behavior.descriptionEn;

/** The text for a prop in that language; what is given for one that is not a prop of the spinners. */
export function propDescription(locale: Locale, name: string, otherwise?: string) {
  const { props } = MESSAGES[locale];
  return Object.hasOwn(props, name) ? props[name as keyof Messages["props"]] : otherwise;
}
