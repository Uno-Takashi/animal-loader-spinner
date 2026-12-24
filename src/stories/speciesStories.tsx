import type { ComponentType } from "react";
import type { ReptileSpinnerProps, SpeciesInfo } from "../core/types.js";
import { spinnerArgs } from "./argTypes.js";
import { Showcase as ShowcaseGrid } from "./Showcase.js";
import { speciesArgTypes, speciesDocs } from "./speciesDocs.js";
import { Variations } from "./Variations.js";

// What every species' story file (src/spinners/<Species>.stories.tsx) has in common.
//
// `title`, `component`, `tags` and the named exports stay written out in each story file: Storybook
// reads them from the source without running it, and the story ids that scripts/capture.mjs and
// the documents use (`spinners-<species>--showcase`, `--behaviors`, `--morphs`, …) come from them.

type Spinner<Morph extends string, Behavior extends string> = ComponentType<
  ReptileSpinnerProps<Morph, Behavior>
>;

/**
 * The part of a species' meta that is built from its metadata: the controls, the default args and
 * the description at the top of the Docs page. Spread it first, before `title`, `component` and
 * `tags`, so that what the file writes out is what holds (the lint rule
 * `storybook/static-csf-properties` checks the order).
 */
export function speciesMeta(info: SpeciesInfo) {
  return {
    argTypes: speciesArgTypes(info),
    args: spinnerArgs,
    parameters: { docs: { description: { component: speciesDocs(info) } } },
  };
}

/** Says which props change something on a species' Showcase: only those it has more than one of. */
function showcaseDescription(info: SpeciesInfo): string {
  const props = [
    ...(info.behaviors.length > 1 ? ["`behavior`"] : []),
    ...(info.morphs.length > 1 ? ["`morph`"] : []),
  ];
  return [
    "Color and mono on light and dark backgrounds.",
    ...(props.length > 0 ? [`You can change ${props.join(" and ")} to see each one.`] : []),
  ].join(" ");
}

/**
 * The Showcase story: color and mono on light and dark backgrounds, the composition attached to
 * PRs. Only the three controls the layout passes on are shown.
 *
 * With the species metadata it also writes the story's description. Without it, the description is
 * the doc comment above the export.
 */
export function showcaseStory<Morph extends string, Behavior extends string>(
  Spinner: Spinner<Morph, Behavior>,
  info?: SpeciesInfo,
) {
  return {
    parameters: {
      layout: "fullscreen",
      controls: { include: ["behavior", "morph", "speedMultiplier"] },
      ...(info && { docs: { description: { story: showcaseDescription(info) } } }),
    },
    render: (args: ReptileSpinnerProps<Morph, Behavior>) => (
      <ShowcaseGrid
        Spinner={Spinner}
        speedMultiplier={args.speedMultiplier}
        morph={args.morph}
        behavior={args.behavior}
      />
    ),
  };
}

/** The Behaviors or the Morphs story: everything of that kind the species offers, side by side. */
export function variationsStory<Morph extends string, Behavior extends string>(
  Spinner: Spinner<Morph, Behavior>,
  info: SpeciesInfo,
  show: "behaviors" | "morphs",
) {
  return {
    parameters: { layout: "fullscreen", controls: { disable: true } },
    render: (args: ReptileSpinnerProps<Morph, Behavior>) => (
      <Variations
        Spinner={Spinner}
        info={info}
        show={show}
        speedMultiplier={args.speedMultiplier}
      />
    ),
  };
}
