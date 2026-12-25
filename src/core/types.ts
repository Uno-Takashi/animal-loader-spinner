import type { HTMLAttributes } from "react";
import type { AnimalGroup } from "./groups.js";

/**
 * Display variant: color (the species' natural body colors) or mono (a one-color silhouette with
 * cut-outs).
 */
export type SpinnerVariant = "color" | "mono";

/**
 * Props accepted by every spinner.
 *
 * `loading`, `color`, `size`, and `speedMultiplier` have the same names and meanings as in
 * react-spinners, and `secondaryColor` as in react-loader-spinner. Any other attribute is passed
 * to the outer `span`. Left out are the attributes that cannot work: `children` and
 * `dangerouslySetInnerHTML` (the component fills the `span` itself, and React throws when both are
 * set) and `prefix` (the species components use that name for their CSS prefix, so it never
 * reaches the `span`).
 *
 * `Morph` and `Behavior` are set per species (each per-species component narrows them to that
 * species' morph and behavior names).
 */
export interface AnimalSpinnerProps<
  Morph extends string = string,
  Behavior extends string = string,
> extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "color" | "children" | "dangerouslySetInnerHTML" | "prefix"
> {
  /** Renders nothing when false. Defaults to `true`. */
  loading?: boolean;
  /**
   * Side of the square. Numbers are px; strings are CSS lengths (a positive number with `%` or a
   * CSS length unit other than `lh`, or a `calc()`, `min()`, `max()`, `clamp()` or `var()`
   * expression). Anything else gives the default, `64`.
   */
  size?: number | string;
  /** Color or mono. Defaults to `"color"`. */
  variant?: SpinnerVariant;
  /**
   * Morph (a color and pattern variety). Defaults to the species' first morph (the wild type or the
   * most common one).
   */
  morph?: Morph;
  /** Behavior (the kind of animation). Defaults to the species' first behavior. */
  behavior?: Behavior;
  /**
   * Mono: the drawing color (defaults to `currentColor`). Color: replaces the main body color. An
   * empty string is the same as not passing it.
   */
  color?: string;
  /**
   * Mono: the cut-out color (defaults to `Canvas`). Color: replaces the second color (markings and
   * the like). An empty string is the same as not passing it.
   */
  secondaryColor?: string;
  /** Speed multiplier for the motion. Defaults to `1`. */
  speedMultiplier?: number;
  /** Label read by assistive technology. Defaults to `"Loading…"`. */
  label?: string;
}

/** Per-morph palette overrides. Only the tokens written here are replaced. */
export interface MorphPalette<Token extends string = string> {
  /** Colors to replace in the color variant. */
  color?: Partial<Record<Token, string>>;
  /**
   * Assignments to replace in the mono variant (a morph that removes the pattern sets the spots to
   * `ink`).
   */
  mono?: Partial<Record<Token, "ink" | "paper">>;
}

/**
 * Per-species palette. The species decides the token names (body, markings, eyes, and so on).
 * Each is passed to the outer element as `--rs-<token>`, and the artwork paints with
 * `var(--rs-<token>)`.
 *
 * `Morph` is the species' morph names. When it is given (`Palette<Tokens, <Species>Morph>`), a key
 * of `morphs` that is not a morph of the species is a type error; when it is left out, any key is
 * accepted.
 */
export interface Palette<Token extends string = string, Morph extends string = string> {
  /** Color of each token in the color variant (default morph). */
  color: Record<Token, string>;
  /**
   * Assignment of each token in the mono variant: ink (the drawing color) or paper (the cut-out
   * color).
   */
  mono: Record<Token, "ink" | "paper">;
  /** Token that the `color` prop replaces in the color variant. */
  primary: Token;
  /** Token that the `secondaryColor` prop replaces in the color variant. */
  secondary: Token;
  /** Palette overrides for the non-default morphs. Keys are morph IDs. */
  morphs?: Partial<Record<Morph, MorphPalette<Token>>>;
}

/** Metadata of a behavior (a kind of animation). */
export interface BehaviorInfo {
  /** ID (kebab-case). The value passed to `behavior`. */
  id: string;
  /** Name (Japanese). */
  nameJa: string;
  /** Name (English). */
  nameEn: string;
  /** Description of this behavior (Japanese). Written as a behavior observed in the species. */
  descriptionJa: string;
  /** Description of this behavior (English). */
  descriptionEn: string;
  /**
   * Length of one cycle (seconds, at normal speed). The period of every motion in this behavior is
   * a divisor of it.
   */
  cycleSeconds: number;
}

/** Metadata of a morph (a color and pattern variety). */
export interface MorphInfo {
  /** ID (kebab-case). The value passed to `morph`. */
  id: string;
  /** Name (Japanese). */
  nameJa: string;
  /** Name (English). */
  nameEn: string;
}

/** Metadata of a species. Each species file holds it as `<SPECIES>_INFO`. */
export interface SpeciesInfo {
  /** ID (kebab-case). Used for `data-species` and for the `species` of `AnimalSpinner`. */
  id: string;
  /** Group of animals: a step of the import path (`animal-loader-spinner/<group>/<id>`). */
  group: AnimalGroup;
  /** Japanese name. */
  nameJa: string;
  /** English name. */
  nameEn: string;
  /** Scientific name. */
  scientificName: string;
  /** Available behaviors (animations). One or more. The first is the default. */
  behaviors: readonly BehaviorInfo[];
  /**
   * Available morphs. One or more. The first is the default (the wild type or the most common
   * one).
   */
  morphs: readonly MorphInfo[];
  /** Directory name of the per-species spec (under `specs/`). */
  spec: string;
}
