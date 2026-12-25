# Implementation Plan: Asian swallowtail spinner

**Branch**: `050-asian-swallowtail` (the spec directory name; the git branch is `feature/050-asian-swallowtail`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a swallowtail from the side in SVG, inside the spinner core's frame (`SpinnerFrame`). A forewing and a hindwing are
drawn once and placed twice, as the far and the near pair. A pair turns about the line of the body by a change of height
and a slant. The abdomen and the proboscis are chains of short pieces that curl.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-aw-`. Only `transform` and `opacity` are animated. The leaf, the flower and the legs
are shown by static rules of the behavior, so that they hold under reduced motion.

## Constitution Check

| Principle                         | Check                                                                                                     | Result |
| --------------------------------- | --------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (050)                                                                         | PASS   |
| II. Biological Accuracy           | The default behavior was read about in two papers on this species. What is stylized is listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                                      | PASS   |
| IV. Color and Mono                | Veins, borders and body are ink; the panels and the fringe are paper                                      | PASS   |
| V. Accessibility                  | Handled by the frame. The wing beat is slowed; no flashing                                                | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                                                           | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

The outline was measured on a photograph from the side. The drawing order is: leaf or flower, egg, far wings, far legs,
abdomen, thorax, near legs, near wings, antennae, head, proboscis. The head is above the near wings, so that it is seen
when they are down.

| Part      | Position                                       | How it is drawn                                                                                                                                                                         |
| --------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Forewing  | Hinge near (68, 66), tip at (52, 12)           | A dark shape; seven pale panels and three pale lines at the base on it; a row of pale dots along the edge (a dashed line with round caps); a pale fringe that ends before the hinge     |
| Hindwing  | From the hinge to (9, 84), the end of the tail | A dark shape with a wavy edge and one tail; five pale panels, four blue marks, two orange marks, a row of dots, the fringe. Near: over the forewing. Far: under it, as seen from inside |
| Far pair  | The same two drawings                          | Taller by 1.05 and leaning forward 5°, with darker panels (`shade`)                                                                                                                     |
| Thorax    | (68, 68)                                       | An ellipse on the line of the body, tilted 26°                                                                                                                                          |
| Abdomen   | From (64, 71), backwards                       | Four rings, each in the one before it, getting smaller; a dark back and a dark line along the side; the ovipositor under the last ring                                                  |
| Legs      | Hips at y 69–72.5, feet at y 89                | Lines with one knee in the mid-tone `limb`, which shows on light and dark pages. Three more, folded, for the flight                                                                     |
| Head      | (77, 64.5)                                     | A circle with a large dark eye; two antennae with thick ends, also in `limb`                                                                                                            |
| Proboscis | From (80, 67.8)                                | Ten pieces, each in the one before it, getting smaller. At rest each is turned by 70° and shrunk to 0.9, and the whole to 0.85, which makes a small coil of two turns                   |
| Leaf, egg | Upper edge at y 88–89; egg at (68, 88.8)       | A long leaf with a midrib and a stalk                                                                                                                                                   |
| Flower    | Upper edge near y 89                           | Two rows of round florets (dashed lines with round caps), the upper one nearly level, with a floret under every foot; a stem and two leaves. The scene is drawn at 0.9 for it           |

## Motion design (at 1× speed)

The transform of a wing is always `rotate(-26deg) scaleY(h) skewX(s) rotate(26deg)` about (67, 66): the height above the
line of the body, and the slant that a view from a little in front gives. Below 0 the wing hangs under the body.

In flight the view is from about 25° above. The near pair is then edge-on well before it is level, while the far pair is
still wide open, and at the lowest point the far pair shows low behind the back. The near pair skips the heights between
0.12 and −0.12 in one step (`steps(1)`), and its pattern, which would break into dots at that height, is hidden meanwhile.

| Behavior          | Target                    | keyframes                                | Period     | Description                                                                                                                                             |
| ----------------- | ------------------------- | ---------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Egg laying        | Forelegs                  | `rs-aw-tap`, `rs-aw-tap2`                | 5 s        | Near leg up at 5, 15 and 25 %, far leg at 10, 20 and 30 %, 15° about the hip                                                                            |
| Egg laying        | Abdomen (each ring)       | `rs-aw-curl`                             | 5 s        | From 36 % to 52 % each ring turns 26° in the one before it, 104° in all; back from 66 % to 82 %                                                         |
| Egg laying        | Ovipositor, egg           | `rs-aw-push`, `rs-aw-lay`                | 5 s        | Out from 51 % to 56 %, in again by 67 %. The egg grows from 54 % to 62 %, stays until 86 % and fades                                                    |
| Egg laying        | Trunk, legs               | `rs-aw-settle`, `rs-aw-yield`            | 5 s        | The trunk sinks by 1.2 while the abdomen is on the leaf. The legs are squashed toward the line of the feet by the same amount, so the feet stay         |
| Egg laying        | Wings (near, far)         | `rs-aw-n1`, `rs-aw-f1`                   | 5 s        | Half open twice while she drums, a little at the leaf, wide at 90 %                                                                                     |
| Sipping nectar    | Proboscis                 | `rs-aw-roll`, `rs-aw-bend`, `rs-aw-grow` | 5 s        | From 6 % to 24 % each joint turns from 70° to 4°, one of them (the knee) to 58°, and the pieces grow to their full size; coiled again from 72 % to 92 % |
| Sipping nectar    | Trunk, legs               | `rs-aw-dip`, `rs-aw-give`                | 5 s        | Three dips by 2, with the same trick for the legs                                                                                                       |
| Sipping nectar    | Wings (near, far)         | `rs-aw-n2`, `rs-aw-f2`                   | 2.5 s      | Open and close slowly                                                                                                                                   |
| Fluttering flight | Wings (near, far)         | `rs-aw-n3`, `rs-aw-f3`                   | 1.2 s      | Down in 45 % of the beat, up in 55 %. The near pair ends at −0.64, the far pair at 0.34                                                                 |
| Fluttering flight | Pattern of the near wings | `rs-aw-dim`                              | 1.2 s      | Hidden from 25 % to 27.5 % and from 64.5 % to 67.5 %, while the wing is edge-on                                                                         |
| Fluttering flight | Trunk; the whole animal   | `rs-aw-bob`; `rs-aw-sway`                | 1.2; 2.4 s | The body rises by 8 while the wings go down; the whole drifts a little over two beats                                                                   |

## Morph design

Thirteen tokens, more than usual. The body needs its own, because it is ink in mono while the panels of the same color are
paper. The thin limbs need a lighter tone than the wings, which have a fringe (`limb`). The far panels (`shade`), the fringe (`rim`) and the vein of the leaf separate overlapping parts. The leaf, the two
pinks of the flower and the egg belong to one behavior each.

The spring form has the same `ground`, a lighter `blue` and an `orange` of its own, and two static rules: a wider edge
around the pale panels (`--rs-aw-w`) and wider blue marks.

## Project Structure

```text
src/insects/asian-swallowtail.tsx             # metadata, palette, CSS, artwork, component
src/insects/asian-swallowtail.stories.tsx     # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/asian-swallowtail.ts # the six further languages of the catalog
tests/insects/asian-swallowtail.test.tsx      # the requirements that can be checked structurally
```

The group `insects` exists already (spec 034). Registration is done after the merge.

## Complexity Tracking

No violations.
