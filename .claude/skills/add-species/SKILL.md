---
name: add-species
description: Use when adding a new animal spinner to animal-loader-spinner ("add a species", "make a spinner for X", "種を足す", "〇〇のスピナーを作って"), or when changing an existing species' art or motion. Covers the per-species spec with sources, plan and tasks, the spinner file contract (INFO, cycle, CSS prefix), the art style guide, the visual check loop with scripts/capture.mjs, tests with tests/helpers.ts, the registry, and working in parallel in a git worktree.
---

# Add a species (animal-loader-spinner)

With only the name of an animal, start with the skill `add-animal`: it finds out what is known, chooses the behaviors
and the view, and comes back here to build.

1 species = 1 spec = 1 component = 1 PR. The models to follow are `specs/059-clownfish/` (without the sections §1 leaves
out), `src/reptiles/leopard-gecko.tsx` and `tests/insects/seven-spot-ladybird.test.tsx`. Common behavior (options, color
and mono, accessibility) is in `specs/001-spinner-core/` and `src/core/`, and is not repeated here.

| §   | Stage                  | Output                                                                                                 |
| --- | ---------------------- | ------------------------------------------------------------------------------------------------------ |
| 0   | Workspace              | A worktree (when working in parallel), installed dependencies                                          |
| 1   | Spec                   | `specs/<NNN>-<id>/spec.md`                                                                             |
| 2   | Plan and tasks         | `specs/<NNN>-<id>/plan.md`, `tasks.md`                                                                 |
| 3   | Implementation         | `src/<group>/<id>.tsx`                                                                                 |
| 4   | Story                  | `src/<group>/<id>.stories.tsx`                                                                         |
| 5   | Tests                  | `tests/<group>/<id>.test.tsx`                                                                          |
| 6   | Visual check           | Stop the Showcase, capture it, look at the images and fix (as many times as it takes)                  |
| 7   | Checks                 | format, lint, typecheck, test, build, check:size                                                       |
| 8   | Registry and changelog | `pnpm run registry`, and a line in `CHANGELOG.md` (when working in parallel, the integrator does both) |
| 9   | PR                     | The skill `open-pull-request`. Attach videos and stills in color and mono                              |

Naming rules: the identifier `<id>` is the English name in kebab-case (`bearded-dragon`), and the file
is named after it (`bearded-dragon.tsx`); the component is PascalCase (`BeardedDragonSpinner`); constants are UPPER_SNAKE
(`BEARDED_DRAGON_INFO`); types are `BeardedDragonMorph` and `BeardedDragonBehavior`; the CSS prefix is
`rs-<2–3 letter abbreviation>-` (`rs-bd-`; it must not collide with another species. Check with
`grep -rhoE "rs-[a-z]+-" src | sort -u`).

`<group>` is the group of the animal, a folder under `src/` listed in `src/core/groups.ts` (`reptiles`). The first
species of a new group adds the group and its singular there, and its entry and pattern to `exports` in `package.json`
(AGENTS.md, "Adding a species"). The PR that opens a group is not one of several in parallel.

## 0. Workspace

The tools are inside the Dev Container. The checkout on the host is mounted at
`/workspaces/<name of its directory>` in the container (`/workspaces/animal-loader-spinner` for a fresh clone).

When working in parallel, create a worktree per species (put it in `.claude/worktrees/` inside the
repository; the container can see it too).

```bash
# On the host (run git on the host; inside the container a worktree's .git cannot be resolved)
git fetch -q origin
git worktree add .claude/worktrees/<id> -b feature/<NNN>-<id> origin/main

# Inside the container (run pnpm and node in the container)
devcontainer exec --workspace-folder <repository root> bash -lc \
  'cd .claude/worktrees/<id> && pnpm install --frozen-lockfile'
```

- From here on, run every `pnpm …` as
  `devcontainer exec --workspace-folder <root> bash -lc 'cd .claude/worktrees/<id> && …'`.
- Run `git` and `gh` on the host, in the worktree's directory. `gates.sh` uses git, so in a worktree it does
  not work inside the container (run the scripts in §7 individually).
- Put captured images in the worktree's `.captures/` (git ignores it; they can be read directly from the
  host).
- **When working in parallel, do not touch shared files**: `src/index.ts`, `src/<group>.ts`,
  `src/registry/`, `src/stories/translations/index.ts` (generated files), `specs/001-spinner-core/`, `AGENTS.md`,
  `package.json`, `CHANGELOG.md`. Touch only the places that belong to your species (`specs/<NNN>-<id>/`,
  `src/<group>/<id>.tsx`, `<id>.stories.tsx`, `src/stories/translations/<id>.ts`, `tests/<group>/<id>.test.tsx`).

## 1. Spec (what and why)

The spec holds:

- **Species profile**: Japanese name / English name, scientific name, classification, distribution, why it
  was chosen.
- **What makes this species distinctive**: the behaviors and morphology to build into the motion and the
  look. Pick what tells this species apart from close relatives.
- **Behavior options (`behavior`)**: a table of identifier, name, content, default.
  **Morph options (`morph`)**: a table of identifier, name, appearance, default.
- **User stories**: P1 = the signature behavior (the default behavior) identifies the species, P2 = it looks
  like the same species in color and in mono, P3 = choosing a behavior and a morph.
- **Functional Requirements**: viewpoint (top-down / side-on), morphology to respect, the signature behavior
  (the order of the motion), **what must not be drawn**, colors, one cycle of 2–6 seconds.
- **Edge Cases**: what survives at small sizes, the rest pose under reduced motion.
- **Sources**: give every statement about behavior and morphology a URL that opens or a DOI. Actually open
  each URL to check it (`curl -s -o /dev/null -w '%{http_code}'`). For papers, cross-check the title, journal
  and authors against Crossref (`https://api.crossref.org/works/<DOI>`). **State explicitly which statements
  could not be verified.** Do not invent sources. Of a clip, write what it really shows (how many animals, from which
  side, which part of the motion), not what it was looked up for, and compare the place it was filmed with the range of the
  species: outside it, it may show a relative.

Constitution II (biological accuracy) comes first. If research cannot confirm in this species the behavior
you meant to make the signature, change it to a behavior that can be confirmed. Put expressions whose
meaning is easy to get wrong (for example, the bearded dragon's arm waving and head bobbing, a signal with
the opposite meaning) under what must not be drawn.

**Say each thing once.** A spec has at most 1,450 words and a plan at most 750, by `wc -w` on the whole file, tables
and sources included. One or two scenarios per user story, and none that only repeats a requirement; a requirement is
one or two sentences; "What could not be confirmed" has one line per statement. The specs up to 055 are longer: do not
copy their length.

The templates of Spec Kit ask for more than a species needs. Leave out of the files:

- Spec: **"Why this priority" and "Independent Test"** in every story. The title keeps `(Priority: P1)` and the story its
  acceptance scenarios: `/speckit-tasks` and `/speckit-analyze` read those, and the scenarios are the test. Also "Key
  Entities", and "Assumptions" when there are none. Requirements and Success Criteria stay.
- Plan: of "Technical Context" only the link to the core's plan and what differs. **"Constitution Check" stays, in one line**
  (the constitution asks for the check): "Principles I to VI: PASS", with the reason only where it is not
  obvious. No table, and "Complexity Tracking" only for a violation. "Project Structure" is the four files of the species.
- The checklist that `/speckit-specify` writes (`checklists/requirements.md`): go through it, then delete it.

## 2. Plan and tasks (how to build it)

The plan includes "Artwork design" (a table of part, position, how it is drawn) and "Motion design" (a table of
motion, target, keyframes, period, content). If things change during implementation, update the plan too.

## 3. Implementation (`src/<group>/<id>.tsx`)

What the file exports (`scripts/gen-registry.mjs` reads this shape):

```tsx
import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

// Central bearded dragon (Pogona vitticeps). Spec: specs/003-bearded-dragon/spec.md
//
// The viewpoint, what is drawn, then the behaviors and the morphs, in a few lines.

export const BEARDED_DRAGON_INFO = {
  id: "bearded-dragon",
  group: "reptiles", // the folder of the file
  nameJa: "…", nameEn: "…", scientificName: "Genus species",
  // The first behavior and the first morph are the defaults.
  behaviors: [
    { id: "arm-wave", nameJa: "…", nameEn: "…", descriptionJa: "… (as a behavior observed in that species; 1–2 sentences)", descriptionEn: "…", cycleSeconds: 4 },
    { id: "…", … },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }, { id: "…", … }],
  spec: "003-bearded-dragon",
} as const satisfies SpeciesInfo;

export type BeardedDragonMorph = (typeof BEARDED_DRAGON_INFO)["morphs"][number]["id"];
export type BeardedDragonBehavior = (typeof BEARDED_DRAGON_INFO)["behaviors"][number]["id"];

// Keep the identifiers separately (referencing the metadata from the component would pull even the
// description text into the consumer's bundle). Same order as INFO.
const MORPHS = ["normal", "…"] as const;
const BEHAVIORS = ["arm-wave", "…"] as const;

const PALETTE: Palette<"body" | "…"> = {
  color: {…}, mono: {…}, primary: "body", secondary: "…",
  morphs: { "…": { color: { body: "#…" } } },   // the diff for non-default morphs
};
const CSS = `
.rs-bd-body{fill:var(--rs-body)}
.rs-bd-b-arm-wave .rs-bd-arm{animation:rs-bd-wave calc(2s / var(--rs-speed)) ease-in-out infinite}
…
`;
const ART = (<>…</>);

export function BeardedDragonSpinner(
  props: AnimalSpinnerProps<BeardedDragonMorph, BeardedDragonBehavior>,
) {
  return (
    <SpinnerFrame {...props} species="bearded-dragon" prefix="bd" morphs={MORPHS} behaviors={BEHAVIORS} palette={PALETTE} css={CSS}>
      {ART}
    </SpinnerFrame>
  );
}
```

`<SPECIES>_INFO` is a plain object literal: `scripts/gen-registry.mjs` evaluates it on its own, without the
rest of the file, and stops when it refers to another constant.

### Rule for imports

- **Every relative import under `src/` is written with the `.js` extension**, in the species file and in
  its story alike: `from "../core/types.js"`, although the file is `types.ts` (or `.tsx`). AGENTS.md says why;
  `tests/package.test.ts` fails on a missing one. Files under `tests/` import `../../src/<group>/<id>` without it.

### Rules for behaviors (`behavior`)

- **What stands under "What could not be confirmed" is not stated as fact** in `<SPECIES>_INFO` or in the translations.
- Add **only behaviors observed in that species**, after writing them into the spec with sources. One or
  more behaviors, **ideally 2–3** (if only one behavior can be confirmed, one is fine. Do not force more).
  The first is the default; make it the one that best represents the species **among those that are seen to move**: at
  120 px, the size of the gallery, the default never looks still for longer than about a second and a half. A behavior
  that is mostly stillness (basking, lying in wait) is an option, not the default.
- Behaviors with opposite meanings are **separate behaviors**, never mixed in one.
- The frame turns the selected behavior into the SVG class `rs-<abbreviation>-b-<behavior>`. Write the
  motion rules under it: `.rs-bd-b-arm-wave .rs-bd-arm{animation:…}`. Rules without a behavior class apply
  in every behavior (blinking, breathing, and so on).
- **There is one artwork (`ART`), whatever the behavior.** Parts shown only in a certain behavior (a tongue,
  a spread frill, and so on) are hidden by default (`transform:scale(0)`, `opacity:0`) and brought out in
  one of two ways. They differ under reduced motion, where every animation is switched off:
  - **By that behavior's keyframes**, when the part or the pose belongs to the motion. Under reduced motion
    it goes back to the common rest pose (the plumed basilisk's `water-run` stops sitting on its branch).
  - **By a static rule** under `rs-<abbreviation>-b-<behavior>`, when the part, the pose or the placement
    has to hold under reduced motion too (the mamushi's `ambush` keeps its head low, with the fallen leaves
    on the ground).
- **The artwork without animation, together with the static rules of the behavior, is the "rest pose" of
  that behavior.** Write it in the spec's Edge Cases, per behavior where it differs. Do not turn one way into the other in an existing species without checking its spec.
- Legs that work in turn need a static angle each: with one for both, the rest pose shows a single leg.
- **A behavior of one sex shows that sex in every morph**, and its description says so. Give the frame the palette without
  its morphs for it, so that `color` and `secondaryColor` still work (the ostrich's `kantling`).
- One cycle (`cycleSeconds`) is set per behavior, 2–6 seconds.

### Rules for morphs (`morph`)

- Add **only morphs that really exist**, after writing them into the spec with sources. Up to 6 single
  morphs that are widely known by their trade names (do not cover combination morphs exhaustively). For a wild
  species, or a species with no morphs in the trade, **just one** (`normal`, the wild type) is fine. If a
  regional population or a natural color variation is well known (for example, the albino Japanese rat
  snake = the white snakes of Iwakuni), it may be added.
- The first is the default: the wild type, or the most common one. The identifier is the trade name in
  kebab-case (`mack-snow`).
- **A morph changes only colors and pattern.** It does not change shape or motion. In `Palette.morphs`,
  write the diff from the default (only the tokens that change).
- Exception (core FR-027): when the options are sexes or life stages of the wild type rather than breeds, and
  the per-species spec says so, an option may also change the outline where the animal's really differs, with
  static rules under `rs-<abbreviation>-m-<morph>` (the plumed basilisk's `female` has a smaller head
  crest and no sails). It still does not change the motion, and no behavior may animate a part whose shape a morph rule sets: the
  animation would override the rule.
- For a morph that removes the pattern, point the spot token at the body token (`spot: "var(--rs-body)"`),
  and make the mono assignment `mono: { spot: "ink" }` as well. Do not repeat the body's hex in the spot
  token: the `color` prop replaces only the body token, and the pattern would come back in the morph's own
  body color. The same goes for any token that is meant to be the body's color.
- Only when the shape of the pattern needs to change (switching between stripes and patternless, and so
  on), write the showing and hiding of elements in the species' CSS under `rs-<abbreviation>-m-<morph>`.
- A young animal's eyes often have another color than the adult's: look them up separately, with a source.

### Rules for the artwork (the same for every species)

- Coordinates are `viewBox="0 0 100 100"`. The artwork fills 80–90 % of the frame, **the animal alone at least half
  of its width**, and **never leaves the frame at any moment of the motion** (what is outside is clipped).
- **A flat design: solid fills and solid strokes** (thick lines for limbs, tails and snake bodies; a thin edge
  only where it separates overlapping parts). No gradients, shadows or filters. Simple rounded shapes; details
  are circles, ellipses and short lines.
- 3–6 color tokens (`body`, `spot`, `eye`, and so on); more only when a part or a behavior needs a color of
  its own, with the reason in the plan. Color uses the species' natural body colors, chosen
  so that **the outline is visible on both white (`#ffffff`) and a dark background (`#0d1117`)** (for a
  near-white or near-black animal, a color shifted away from white or black).
- Mono assigns `ink` to the parts that form the outline and `paper` to the details (spots, eyes, seams).
  A body part that is only a stroke (a leg, an antenna) is never `paper`: it would vanish into the page. **Scenery is a
  thin `ink` line**, never a filled shape behind the animal.
  To tell overlapping parts apart, put a thin `paper` edge between them. **At the peak of its motion the moving part
  leaves the outline of the body or is parted from it by a `paper` line**; ink on ink does not move.
- `primary` is the token for the main body color; `secondary` is the second token, such as the markings.
- The outline and the motion are still seen at 16–24 px (details may be lost).

### Rules for CSS

Where they are checked: `expectSpinnerConventions` in `tests/helpers.ts`, which every species test
runs through `describeSpinnerContract` (§5), checks every rule below that can be read from the CSS text (the
prefix, `<` `>` `&`, the form of a motion and of a delay, keyframes names, periods and cycles, no motion under a
morph class, what keyframes set, `transform-origin`).
`tests/species.test.ts` renders every species file in every behavior and morph and checks what needs the
artwork: that every selector selects an element and that no delay is reset by the `animation` shorthand. It
also checks that no two species files have the same prefix, and looks for `${`. Any other way of building a
string (a `.join("")` in a JSX prop, say) is seen only by `check:size`, after a build. "No flashing" is
judged by eye.

- **No string built by an expression (`${…}`, `.join("")`) anywhere in the species file**, in the CSS (one template
  literal) or in the artwork (``d={`M10 20${SHARED}`}``). The consumer's bundler cannot prove that it has no side
  effects, and the species stays in every bundle. Write repeated path data out in full.
- Every class name and keyframes name starts with `rs-<abbreviation>-` (a `<style>` inside an SVG applies to
  the whole document).
- A class without a rule may be used as a test hook. Name it after the part it marks (`rs-gi-crest`).
- Do not write `<`, `>` or `&` (they land where they are parsed as HTML. The child combinator `>` cannot be
  used; the descendant combinator can).
- A motion always has the form `animation:<name> calc(<seconds>s / var(--rs-speed)) <easing> infinite`, with
  nothing after it: the duration divided by the speed multiplier, `linear`, an `ease…` keyword or a
  `cubic-bezier()`, and looping (a count stops the spinner while the consumer is still loading; `alternate`
  doubles the period). `<name>` is keyframes defined in the same CSS, once, and no keyframes are left unused.
- The only `animation-…` longhand in a rule is the delay, divided by the speed multiplier too:
  `animation-delay:calc(-<seconds>s / var(--rs-speed))`. Make delays negative so that it is already moving
  from the start.
- **The `animation` shorthand resets `animation-delay`.** Write a delay in a rule that names the same
  behavior class as the rule with the shorthand and comes after it
  (`.rs-lg-b-tail-wave .rs-lg-seg{animation:…}`, then `.rs-lg-b-tail-wave .rs-lg-s2{animation-delay:…}`),
  or after the shorthand inside the same rule. Never in the part's base rule (`.rs-lg-s2{…}`): the
  behavior's shorthand has more classes, wins, and the delay is in the CSS and does nothing. The test works
  the cascade out by counting classes (a delay must have at least as many as every shorthand that selects
  the same element, and come later when the count is equal), so the selectors of rules with motion are
  made of classes and the descendant combinator only.
- **The period of every motion is a divisor of the behavior's `cycleSeconds`** (for 4 seconds: 4, 2, 1, 0.5), so that
  the pose does not jump at the seam; of a rule without a behavior class, a divisor of the cycle of every behavior. The
  longest period equals one cycle.
- Animate only `transform`, `opacity`, `stroke-dashoffset`, `offset-distance` and colors (`fill`, `stroke`).
  A keyframe may also set `animation-timing-function`, the easing up to the next keyframe (`steps(1)` holds
  the pose and then jumps, for a move made while out of sight). No flashing.
- Write `transform-origin` with viewBox coordinates directly in px, like `50px 62px`.

### How to build motion (common shapes)

- **A travelling wave (a tail, a body undulation)**: make the segments nested `<g>` elements and delay the
  same keyframes more the further out the segment is (the tail in `leopard-gecko.tsx`). Every joint of a chain gets a
  **full circle** as wide as the part, centered on the pivot, or a bend opens a gap or a corner.
- **Closing an eye**: hide the iris and show a line for the lid. `scaleY` alone leaves a squashed eye.
- **Following a path (a snake)**: on a closed `path`, make a line as long as the body with
  `stroke-dasharray` and animate `stroke-dashoffset`. For the pattern, overlay fine dashes on the same path.
  The head travels along the same path with `offset-path` + `offset-rotate:auto`.
- **In and out (a turtle's head, a tongue)**: animate `translate` or `scale` with keyframes that spend a
  long time at rest.
- **Rotating (a forelimb, an eye)**: put the pivot in `transform-origin` and `rotate`. If there are two
  joints, nest `<g>` elements. A far leg drawn as a shifted copy inside the trunk turns with
  the trunk: check that its foot still stands on the ground when the trunk tilts.
- **Views or patterns that replace each other**: never both visible, not even half faded, and never both gone. Swap
  them in one instant (`62%{opacity:1}62.01%{opacity:0}`, the other the reverse), or while they are out of sight.
- **Happening in sequence**: within keyframes one cycle long, allot the time in % (`0%,40%{…}50%{…}`).

## 4. Story (`src/<group>/<id>.stories.tsx`)

Copy `src/reptiles/leopard-gecko.stories.tsx` and change the three names (the species, the component and
`<SPECIES>_INFO`). `title` is `<Group>/<Species>` (`Reptiles/BeardedDragon`), and there are five stories: `Playground`, `Mono`,
`Showcase`, `Behaviors`, `Morphs` (omit `Morphs` if there is only one morph). Once the species is
registered, `tests/stories.test.ts` checks the title and these stories. The story id is
`<group>-<lowercase species name>--showcase` (`BeardedDragon` → `reptiles-beardeddragon--showcase`).

Everything the species have in common comes from `src/stories/speciesStories.tsx`, built from
`<SPECIES>_INFO`: `speciesMeta` (the controls, the default args and the metadata the Docs page is written
from), `showcaseStory` (the four panels) and `variationsStory` (the `Behaviors` and `Morphs` layouts). Do not write a
`render` in the story file.

- Keep `title`, `component` and `tags` written out in the meta, after the `...speciesMeta(…)` spread (the
  lint rule `storybook/static-csf-properties` checks the order), and keep each story as its own
  `export const` line. Storybook reads these from the source without running it, and the story ids come
  from them.
- The catalog is in eight languages (`LOCALES` in `src/stories/messages.ts`). English and Japanese come from the
  metadata (`nameJa`, `nameEn`, `descriptionJa`, `descriptionEn`). Write the other six in
  `src/stories/translations/<id>.ts`, copied from another species: `pnpm run registry` refuses to register a
  species without it, and its type fails on a behavior or a morph that is missing.
  - Take the species' name from what field guides and keepers use in that language, not from a translation of the English
    name, and **check it against the scientific name in each language** (the Wikipedia article in it, iNaturalist's
    common names): it must not be the name of a relative or of the whole genus.
  - A behavior or a morph that other species have too gets their wording. `SHARED_NAMES` in
    `tests/catalog.test.tsx` holds the most common ones (walk, swim, normal, albino, the adult and the juvenile bird)
    and the test fails on another; look up the rest with `grep` in `src/stories/translations/`. A walk that differs says so in `nameEn` too ("Belly walk").
  - Say what the English and the Japanese descriptions say: no fact more, none less.
  - Leave a morph's trade name in English where keepers who write in that language do (most in Spanish, French,
    German and Portuguese), and use the established word where there is one (most in Chinese and Korean).
- The descriptions of the stories are in `src/stories/messages/<language>.ts`, so do not write doc comments
  (`/** … */`) above the stories. When the species' morphs are not breeds, pass the text that says what they are to
  `variationsStory` (`"LifeStages"` in `japanese-skink.stories.tsx`), and add it in every language if there is none
  that fits.

## 5. Tests (`tests/<group>/<id>.test.tsx`)

Write tests for those of the spec's functional requirements **that can be checked structurally**.

**Start with the contract shared by every species.** Call it once, first thing inside the species'
`describe`, with the values from the spec written out (do not read them from the component or from `INFO`: the
point is that a change to one of them fails):

```tsx
const setup = spinnerSetup(LeopardGeckoSpinner); // from ./helpers

describe("Leopard gecko", () => {
  describeSpinnerContract(LeopardGeckoSpinner, LEOPARD_GECKO_INFO, {
    spec: "002-leopard-gecko",
    scientificName: "Eublepharis macularius",
    behaviors: { "tail-wave": 4, "tongue-flick": 4 }, // id: seconds of one cycle; the first is the default
    morphs: ["normal", "albino" /* … */], // the first is the default
    primary: "body", // the token `color` replaces
    secondary: "spot", // the token `secondaryColor` replaces
    paper: ["spot", "eye"], // the tokens that are paper in mono; every other one has to be ink
    paperOf: { blizzard: ["eye"] }, // the morphs that differ
  });
```

`tests/contract.ts` then checks the metadata, the conventions for the CSS, the names in both languages,
the defaults and the fallback for unknown names, that every behavior and morph can be selected, the common
props, that every color token the CSS uses has a value in every morph (color and mono) and paints a part that is seen
at some time, that each morph has a primary color of its own, that a morph changes neither the artwork nor the motion, what the color props
replace, and for every behavior that **nothing jumps at the seam, nothing that is painted leaves the frame, and the
animal is seen at 0 s and at rest**. **Do not write any of that again in the species file.** It runs whether or not
the species is registered, and `tests/species.test.ts` fails for a species file whose test does not call it.
Exceptions are declared in the call, each with its reason in a comment:

- `sameColorAs`: a morph that differs in the pattern only.
- `keepsPrimaryColor`: a token that repeats the primary color on purpose; the default is to point it at
  `var(--rs-<primary>)`.
- `leavesFrame`: selects what may leave the frame, such as a ground that runs on (`".rs-lg-ground"`).
- `jumps`: selects what may jump at the seam, such as a pattern that has moved on by whole lengths.
- `unread`: selects what `tests/pose.ts` cannot place (a part on an `offset-path`).

The contract fails for a `leavesFrame`, `jumps` or `unread` that is not needed. An animal that is cut off or jumps is a
mistake in the artwork, never an exception.

After that come the tests of this species alone. `setup(props)` renders the spinner and returns
`{ frame, svg, css }`; it can be called several times in one test. `poseOf(frame)` in `tests/pose.ts` says where any
part of the drawing is at any second (`matrix`, `point`, `strokes`, `box`, `value`, `opacity`), through all the groups it is in
and with the motion the cascade really applies; `outline`, `strokeWidth` and `spread` read the outline of a part, the width
of a line at a time it is seen, and how far some values are apart; `maxBy`, `minBy` and `farthest` find the top of a line, the
moment of the widest gape or the tip of a limb, and `slopeOf` the direction from one point to another; `jointOf` is where the
`transform-origin` of a part is, `middleOf` the middle of a box, of points or between two, `scaleOf` the size a matrix gives a
part, and `lengthOf` the length of a line through all its points; `distanceTo` says how near a line comes to a point (after `dense`,
which puts points on its straight parts too), `gapBetween` how near two outlines come to each other, `overhang` how far one
reaches out of another, and `jolt` how much a velocity changes at a moment, as at a hit or a hard turn; `expectPlanted`
(with `dashesOf` for a dashed ground) checks feet, and `expectInFrame` with a negative `overshoot` a distance from the
edge, if a requirement asks for one. `tests/helpers.ts` reads the CSS and the colors. Look in both before writing a helper. Start the title of a test with the id of the requirement it checks. Do not
assert arithmetic on numbers typed into the test: compute from what was read from the CSS or the artwork, or
write it as a comment.

**A test has to be able to fail, and says something the others do not.** No case that contradicts another, repeats the
contract, or restates a number of the source. A species test has no evaluator of transforms or keyframes of its
own. Most have 250 to 450 lines: in a longer one, look for a check made twice and for a helper that belongs in
`tests/pose.ts`.

- **Every trait in a MUST sentence that can be checked gets one assertion**: a sentence with three traits needs three.
- Per behavior: which parts move, in which order and how often, read from the pose, and that other behaviors' motions
  are not mixed in.
- What leaves a part (a drop, a splash) starts at that part in both coordinates, at the first moment it is seen. What follows
  something (a head, an eye) points at it on the way there and on the way back.
- Per morph: whether there is a pattern, and the traits of the real morph (for example, an albino has no black).
- What must not be drawn: by what is there instead (the number of toes, what is painted at a place, the angle a part never
  passes). Not by searching for a class name: nobody would draw the mistake under that name.
- Colors: **the color painted on the part** (`paintOf(pose, selector)` in `tests/pose.ts`, or `painter(frame)(...selectors)`
  for shapes and lines that share one), not a token (`tokenOf`), which may be used nowhere. Both fail for a part that
  nobody sees at that time (at rest, if you give none): read it in the behavior, the morph and the moment that show it,
  or ask `pose.seen(part, paint, time)`. One part that is seen is enough for a selector, so give two parts that both
  have to be there (near and far) a selector each. Ask for a **hue or a contrast**
  ("orange", "darker than the body"; `channels`, `chroma`, `luminance` (0 to 1), `channelSum` (0 to 765) and `contrast` in
  `tests/helpers.ts`), not the hex that the source has. `contrast` is the same both ways round: for "darker" or "lighter"
  compare the `channelSum` of the two as well. The mono `ink` / `paper` assignment is `paper` in the contract.

Appearance (the outline, the impression of the colors, how natural the motion is) cannot be checked
automatically. Look at it with your own eyes in §6.

## 6. Visual check (as many times as it takes)

```bash
# Inside the container. <story> is <group>-<lowercase species name>--showcase
pnpm run build-storybook
pnpm run capture --story <story> --out .captures --name <id> --no-video --at 0,1,2,3
# Everything to compare in one picture, .captures/<id>-looks-sheet.png: a row for each combination of --args (repeat it for each
# behavior and morph, in color and mono), --globals and --size, a column for each time, and the reduced-motion pose
pnpm run capture --story <…>--playground --out .captures --name <id>-looks --no-video --sheet --at 0,0.5,1,1.5,2,2.5 \
  --args "behavior:<behavior>" --args "behavior:<behavior>;variant:mono" --args "morph:<morph>" \
  --globals scheme:light --globals scheme:dark --size 120,32,16
# The stories that line up everything selectable (<group>-<lowercase species name>--behaviors / --morphs)
pnpm run capture --story <…>--behaviors --out .captures --name <id>-behaviors --no-video --viewport 640x480 --at 0.5,1.5,2.5
pnpm run capture --story <…>--morphs --out .captures --name <id>-morphs --no-video --viewport 640x480
```

**Open `.captures/<id>-t<seconds>.png` (four panels: color and mono × light and dark background) and the sheet as images
and look at them.** What to look at:

- Does it look like the species? Is the spec's "morphology to respect" drawn?
  **Is there nothing that must not be drawn?**
- **Per behavior**: does the behavior show up as a different pose at each stopped time (is it moving)? Can
  the behaviors be told apart? Put them in one sheet, a row each, in mono at 32 px, at the turning points of their motion.
- **Per morph**: do the morph's traits come through? Does the outline stay distinct on the white and the
  dark background?
- Mono: can the silhouette be made out? Do overlapping parts stay distinct? (`--sheet` sets `secondaryColor` to
  the page's color in a row with `variant:mono`, as the Showcase does.)
- Views or patterns that replace each other: 6 to 8 frames across the change (a sheet with `--at` in small steps).
- Does it stay inside the frame (the 240 px square of each panel) at every time?
- The seam of the cycle: are the two captures from `--at 0,<one cycle>` the same picture?
- Small and large: does the outline survive at 16 to 32 px (the sheet shows these sizes enlarged too)? Look also at
  `--size 480` (**joints of chained parts**, gaps, edges that show under a moving part).

If something is off, fix it and capture again. **Do not stop after one pass.**

When it is finished, record it for the PR.

```bash
pnpm run capture --story <story> --out .captures --name <id> --seconds <one cycle × 2 + 1> --at <times to show>
pnpm run capture --story <…>--behaviors --out .captures --name <id>-behaviors --viewport 640x480 --seconds <one cycle × 2 + 1>
pnpm run capture --story <…>--morphs --out .captures --name <id>-morphs --viewport 640x480 --seconds 5
pnpm run capture --story <story> --out .captures --name <id>-reduced --reduced-motion --seconds 4
```

## 7. Checks

Read the whole diff once more before opening the PR, as somebody else's: code that another species has too (move it to
`src/core/` or `tests/`), comments and documents that explain the obvious or say it twice, tests that contradict each
other or cannot fail, and requirements without a test. Fix what turns up in the same PR when it is about this species, in
a PR of its own when it is about all of them.

```bash
pnpm run format && pnpm run lint && pnpm run typecheck && pnpm run test
pnpm run build && pnpm run check:size      # fails above 5 kB compressed
```

`check:size` measures only the published (registered) components. When working in parallel too, run
`pnpm run registry` before measuring (§8 says how to restore the files).
**Stay at 4.85 kB or less, measured again after the fixes of the review**: above it, simplify the artwork (fewer digits in
coordinates, fewer parts, fewer behaviors).

## 8. Registry and changelog

```bash
pnpm run registry        # regenerates src/index.ts, src/<group>.ts, src/registry/ and the species tables in README.md
pnpm run test            # the species list, generic component and story file tests must pass with the new species
```

Look at the new species in the Gallery at a small size too: `gallery--small` (`--args perPage:999` for every species on one page).

The file of a species is in the package from the PR that adds it; its name is in the lists when it is registered.
A release refuses to run in between (`pnpm run registry:check --all`). In the PR that registers
it, add a line to `CHANGELOG.md` under `## [Unreleased]` (create the group heading if it is not there yet), in words a
user of the package understands:

- A new species goes under `### Added`: the English name, the component, its behaviors and its morphs, for
  example "Gila monster (`GilaMonsterSpinner`): behaviors `tongue-flick` and `dig`; morph `normal`."
- A new behavior or morph of an existing species also goes under `### Added`.
- A change to an existing species' artwork or motion that a user can see goes under `### Changed`; a
  correction (something was drawn or moved wrongly) goes under `### Fixed`. Say what looks different.
- A removed or renamed species, behavior or morph goes under `### Removed` or `### Changed`. It is a
  breaking change (`specs/001-spinner-core/contracts/public-api.md`, "Versioning promise").

A change nobody using the package can see (tests, stories, a refactor with the same output) gets no line.
`tests/package.test.ts` checks the shape of the file, not whether a line was added: that is the checkbox in
the PR template.

When working in parallel, commit neither the generated files nor the changelog line: the integrator does, after
the species branches have been merged into `main`. After running `pnpm run registry` to check, restore the files with
`git checkout -- 'src/*.ts' src/registry src/stories/translations/index.ts README.md`. `registry:check` and the tests
pass while species files are not registered yet.

## 9. PR

Follow the skill `open-pull-request`. In the Screenshots artifact, include the Showcase video, stills, the
poses at stopped times, and the reduced-motion video, and paste one still into the body. In the body, write
the behaviors that were built in, what was not drawn, and the points that the sources could not confirm.
