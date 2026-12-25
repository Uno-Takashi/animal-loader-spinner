import type { ComponentType } from "react";
import type { AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";
import { spinnerArgs } from "./argTypes.js";
import { Showcase as ShowcaseGrid } from "./Showcase.js";
import type { Messages } from "./messages.js";
import { speciesArgTypes } from "./speciesDocs.js";
import { Variations } from "./Variations.js";

// What every species' story file (src/<group>/<id>.stories.tsx) has in common.
//
// `title`, `component`, `tags` and the named exports stay written out in each story file: Storybook
// reads them from the source without running it, and the story ids that scripts/capture.mjs and
// the documents use (`reptiles-<species>--showcase`, `--behaviors`, `--morphs`, …) come from them.

type Spinner<Morph extends string, Behavior extends string> = ComponentType<
  AnimalSpinnerProps<Morph, Behavior>
>;

/**
 * The part of a species' meta that is built from its metadata: the controls, the default args, and the
 * metadata itself, from which the Docs page (.storybook/DocsPage.tsx) writes its text in the language
 * that is picked. Spread it first, before `title`, `component` and `tags`, so that what the file writes
 * out is what holds.
 */
export function speciesMeta(info: SpeciesInfo) {
  return { argTypes: speciesArgTypes(info), args: spinnerArgs, parameters: { species: info } };
}

/** The entry of `stories` in messages.ts that describes a story, when it is not the story's name. */
type Text = keyof Messages["stories"];

/**
 * The Showcase story: color and mono on light and dark backgrounds, the composition attached to
 * PRs. Only the three controls the layout passes on are shown.
 */
export function showcaseStory<Morph extends string, Behavior extends string>(
  Spinner: Spinner<Morph, Behavior>,
) {
  return {
    parameters: {
      layout: "fullscreen",
      controls: { include: ["behavior", "morph", "speedMultiplier"] },
    },
    render: (args: AnimalSpinnerProps<Morph, Behavior>) => (
      <ShowcaseGrid
        Spinner={Spinner}
        speedMultiplier={args.speedMultiplier}
        morph={args.morph}
        behavior={args.behavior}
      />
    ),
  };
}

/**
 * The Behaviors or the Morphs story: everything of that kind the species offers, side by side. `text` is
 * for a species whose morphs are not breeds.
 */
export function variationsStory<Morph extends string, Behavior extends string>(
  Spinner: Spinner<Morph, Behavior>,
  info: SpeciesInfo,
  show: "behaviors" | "morphs",
  text?: Text,
) {
  return {
    parameters: { layout: "fullscreen", controls: { disable: true }, text },
    render: (args: AnimalSpinnerProps<Morph, Behavior>) => (
      <Variations
        Spinner={Spinner}
        info={info}
        show={show}
        speedMultiplier={args.speedMultiplier}
      />
    ),
  };
}
