# Implementation Plan: Humpback whale spinner

**Branch**: `091-humpback-whale` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

A humpback whale at the surface of the sea, with a figure for each behavior: the back and the flukes from behind, and the whale
without its tail from the side. An inner `svg` cuts both off at the surface.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-hw-`.

## Constitution Check

Principles I to VI: PASS. The dive follows photographs of one whale (II); in mono the body is ink, the white below it paper (IV).

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: sea, far halves of the rings, whale, front of the sea, waterline, near halves of the rings.

| Part     | Position                  | How it is drawn                                                                                              |
| -------- | ------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Flukes   | x 7–93, up to y 26        | One half, mirrored: a serrated blade with its pattern, a bar as long for the edge-on view, the falling water |
| Stock    | Below the flukes          | Runs out along both flukes, narrow below them, wider toward the water; a small piece covers the joint        |
| Back     | x 23–77, over y 84        | A dome with the fin, a narrow wedge, behind its top                                                          |
| Blow     | Over the back             | Six dashed lines that fan out from the blowhole; in color also mist, two translucent shapes                  |
| Whale    | x 16–75, from the surface | Drawn level and turned upright; trunk and head meet at the shoulder, each with belly and grooves             |
| Flippers | Behind the head           | One drawing used twice: over the belly, and mirrored behind the back                                         |
| Splash   | Where the head goes under | Foam and thrown drops behind the whale; two small copies where the tips of the flukes go under               |
| Surface  | y 84                      | A wavy line that closes the body; in color also the sea below it                                             |

## Motion design (at 1× speed)

One cycle of every motion lasts 5.6 s in the dive and 4 s in the breach.

| Behavior | Target        | keyframes         | Description                                                                                    |
| -------- | ------------- | ----------------- | ---------------------------------------------------------------------------------------------- |
| Dive     | Tail          | `rs-hw-heave`     | Stands, sinks, is put back under water, rises again                                            |
| Dive     | Halves        | `-bend`           | Hang while the dark side shows, stand in a V afterward                                         |
| Dive     | Blade, bar    | `-flip`, `-rim`   | The blade turns over; while it is thinner than the bar, the bar replaces it                    |
| Dive     | Pattern       | `-show`           | Seen from the edge-on view on, until the tail is under water                                   |
| Dive     | Falling water | `-run`            | Runs down from the trailing edge while the tail rises                                          |
| Dive     | Back, fin     | `-roll`, `-fin`   | The back comes up, the fin after it and under again; both sink                                 |
| Dive     | Blow          | `-blow`           | Shoots up just after the back, widens a little and fades                                       |
| Dive     | Splashes      | `-tap`            | Up as the tips go under, down before the blow                                                  |
| Breach   | Whale         | `-leap`           | Rises steeply and slows down, tips over, falls faster and faster, past level, and sinks        |
| Breach   | Head          | `-nod`            | Ahead of the trunk in the fall; a skew at the shoulder leaves the joint closed                 |
| Breach   | Flippers      | `-arm`            | Spread and trailing when they come out, lifted, thrown up in the fall; the far one 0.2 s later |
| Breach   | Splash        | `-foam`, `-spray` | When the head goes under                                                                       |
| Both     | Rings         | `-ring`           | As the whale goes under; a second one later, in the dive when the flukes come up               |

Both begin near the pose without motion.

## Morph design

Twelve tokens. `jaw`, the mouth and the knobs under it, is `groove` in color but paper in mono. `root` and `under` are the middle and the
outer part of the underside of the flukes: `white-fluke` changes `root`, `black-fluke` `under` and the belly, `white` the whole skin.

## Project Structure

```text
src/mammals/humpback-whale.tsx              # metadata, palette, CSS, artwork, component
src/mammals/humpback-whale.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/humpback-whale.ts  # the six further languages of the catalog
tests/mammals/humpback-whale.test.tsx       # the requirements that can be checked structurally
```
