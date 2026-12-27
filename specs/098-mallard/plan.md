# Implementation Plan: Mallard spinner

**Branch**: `098-mallard` (the spec directory name) | **Date**: 2026-12-27 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the duck from the side as one jointed figure, and show the parts above and below the water in two inner `svg` elements that meet at the water
line.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-md-`.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

The water line lies at y = 48 from x = 4 to 96. The same drawing of the duck is used three times: above the line once in the color of the rim, slightly
wider, and once in its own colors; below the line in its own colors at 76 % (mono: 45 %) opacity.

| Part  | Pivot                   | How it is drawn                                                                                         |
| ----- | ----------------------- | ------------------------------------------------------------------------------------------------------- |
| Trunk | (45, 46)                | Boat-shaped, over the black rear; white patch between the two; breast in front                          |
| Wing  | (60, 36)                | Closed; blue patch with white edges                                                                     |
| Tail  | (24, 36)                | White and pointed, with the open curl above it; upside down it makes a V with the wing tip              |
| Neck  | (69, 38), (70, 30)      | Two pieces that bend alike; the lower one belongs to the breast, the ring lies at the foot of the upper |
| Head  | (71, 21)                | Round; the bill (76, 19) can get shorter on its own, which shows a head that turns                      |
| Legs  | (42, 52), foot (42, 60) | Shank and web; the far leg 5 further forward and darker                                                 |
| Water |                         | Area (color only) and line, a wave on each side, dashes that pass (`swim`), drops from head and bill    |

Seventeen color tokens, as each morph colors the parts differently or mono needs ink for one and paper for the other: body, head, ring, breast, wing,
rump, tail, bill, saddle (also crown and eye line), mark (feather marks), leg, far, speculum; dark (eye), edge (rim); water, foam. Ring, white patch and
curl are taken away by rule in the morphs that lack them; mottles, crown and eye line are shown only in the female.

## Motion design

| Behavior | Target      | Period | Content                                                                                                                          |
| -------- | ----------- | ------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `dabble` | Trunk       | 5 s    | Afloat, tips from 1.1 s, upright from 1.5 to 3.05 s with a small sway, level at 3.45 s                                           |
| `dabble` | Neck, head  | 5 s    | The bill turns down, then the neck reaches; under water the bill goes to and fro; the bill is out at 3.6 s, the neck up at 3.9 s |
| `dabble` | Bill        | 5 s    | Four times short from 3.85 to 4.35 s: a shake to the sides                                                                       |
| `dabble` | Tail, wing  | 5 s    | Upright the tail turns to the belly and the wing to the back; at the end four beats of the tail, lower and shorter each time     |
| `dabble` | Feet        | 0.5 s  | In turn; upside down they cross the water line                                                                                   |
| `dabble` | Waves       | 1 s    | Run outward; a second motion of 5 s sets their height, full at the tip and at the return                                         |
| `dabble` | Drops       | 5 s    | One leaves the tip of the bill at 3.7 s and is in the water at 3.9 s; six fly off with the shake                                 |
| `swim`   | Feet        | 1 s    | Back with the web open, forward with the web folded to half its width                                                            |
| `swim`   | Duck, water | 1 s    | The duck surges with each stroke of either foot; the dashes move on by one length, the stern wave trails off                     |
| `swim`   | Tail        | 4 s    | A wag of four beats in 0.9 s                                                                                                     |

At rest `dabble` keeps the upright pose, and in both behaviors the far leg stands at an angle of its own. The times are those of the
footage, but for the slower kicks.

## Project Structure

```text
src/birds/mallard.tsx                # metadata, palette, CSS, artwork, component
src/birds/mallard.stories.tsx        # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/mallard.ts  # the six further languages of the catalog
tests/birds/mallard.test.tsx         # the requirements that can be checked structurally
```
