import type { AnimalGroup } from "../../core/groups.js";

export const en = {
  groups: {
    reptiles: "Reptiles",
    amphibians: "Amphibians",
    mammals: "Mammals",
    insects: "Insects",
    birds: "Birds",
    fishes: "Fishes",
    arachnids: "Arachnids",
    mollusks: "Mollusks",
    jellyfishes: "Jellyfishes",
    crustaceans: "Crustaceans",
  } satisfies Record<AnimalGroup, string>,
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
    NaturalForms:
      'Every available form. The "morphs" of this species occur in nature (sexes, ages, seasons or colorings), and are not breeds.',
  },
  /** The description of a prop in the table of controls. */
  props: {
    loading: "Renders nothing when false.",
    size: "Side of the square. Numbers are px; strings are CSS lengths (a positive number with `%` or a CSS length unit other than `lh`, or a `calc()`, `min()`, `max()`, `clamp()` or `var()` expression). Anything else gives the default.",
    variant:
      "Color (the species’ natural body colors) or mono (a one-color silhouette with cut-outs).",
    color:
      "Mono: the drawing color (defaults to the text color). Color: replaces the main body color.",
    secondaryColor:
      "Mono: the cut-out color (defaults to Canvas). Color: replaces the second color (markings and the like).",
    speedMultiplier: "Speed multiplier for the motion.",
    label: "Label read by assistive technology.",
    behavior: "Behavior (the kind of animation). Each species has its own names.",
    morph: "Morph (a color and pattern variety). Each species has its own names.",
    group: "The group of animals shown.",
    page: "The page of the list. The first is 1.",
    perPage: "How many species a page has.",
  },
  core: [
    "Every spinner accepts the same props. Here you can try them with sample artwork that does not depend on any species (an egg, which is not published).",
    "",
    "`loading`, `color`, `size`, and `speedMultiplier` have the same names and meanings as in react-spinners, and `secondaryColor` as in react-loader-spinner.",
    "Any other attribute (`className`, `style`, `data-*`, `aria-*`) is passed to the outer `span[role=status]`.",
    "",
    "Each species defines the names you can pick for `behavior` and `morph`. The egg’s are made up to show how the mechanism works.",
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
  groupFilter: "Filter by group",
  allGroups: "All",
  pages: "Pages",
  previousPage: "Previous",
  nextPage: "Next",
  /** Between a name and what it says. */
  colon: ": ",
};

/** What every language has to have. A text missing in one is a type error. */
export type Messages = typeof en;
