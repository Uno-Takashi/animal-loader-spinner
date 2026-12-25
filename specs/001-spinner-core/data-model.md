# Data Model: Spinner core (PoC)

No data is stored. What is defined here is the props the components take and the static definitions the
library holds.

## Spinner props (`AnimalSpinnerProps`)

| Field                                  | Type                 | Default                     | Meaning                                                                                                                             | Invalid values                                                                                            |
| -------------------------------------- | -------------------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `loading`                              | `boolean`            | `true`                      | Renders nothing (`null`) when false                                                                                                 | —                                                                                                         |
| `size`                                 | `number \| string`   | `64`                        | One side of the square. Numbers are px. Strings are CSS lengths (`2rem`, `48px`, `100%`, `10dvh`, `5cqi`; see "Size strings" below) | Negative, 0, not a number, unitless string, a unit that is not a CSS length unit, the unit `lh` → default |
| `variant`                              | `"color" \| "mono"`  | `"color"`                   | Color or mono                                                                                                                       | Prevented by the types. `"color"` if one arrives at runtime                                               |
| `morph`                                | Per-species names    | The species' first morph    | Morph (the color and pattern of a variety)                                                                                          | A name the species does not have → default                                                                |
| `behavior`                             | Per-species names    | The species' first behavior | Behavior (the kind of motion)                                                                                                       | A name the species does not have → default                                                                |
| `color`                                | `string`             | —                           | Mono: the drawing color (default `currentColor`). Color: replaces the color of the main token                                       | Empty string → treated as not passed                                                                      |
| `secondaryColor`                       | `string`             | —                           | Mono: the cut-out color (default `Canvas`). Color: replaces the color of the second token                                           | Empty string → treated as not passed                                                                      |
| `speedMultiplier`                      | `number`             | `1`                         | Multiplier for the speed of the motion                                                                                              | 0 or less, not finite → `1`                                                                               |
| `label`                                | `string`             | `"Loading…"`                | The label read by assistive technology                                                                                              | —                                                                                                         |
| `className`, `style`, other attributes | Attributes of `span` | —                           | Passed to the outer element. `style` takes precedence over the component's defaults, and `role` replaces `status`                   | `children`, `dangerouslySetInnerHTML` and `prefix` are prevented by the types (see "Attributes" below)    |

### Size strings

A `size` string is used as written when it is one of the following. Anything else gives the default size, so
that a mistyped value still leaves a spinner of a known size instead of a declaration the browser drops.

- A positive decimal number (`48`, `1.5`, `.5`) followed by `%` or a CSS length unit. Every length unit of
  CSS Values and Units Level 4 (font-relative, viewport, absolute) and the container query length units of
  CSS Conditional Rules Level 5 are accepted, except `lh`, in any letter case (`48PX` is `48px`):
  - font-relative: `em`, `ex`, `ch`, `cap`, `ic`, and each with `r` in front (`rem`, `rex`, `rch`, `rcap`,
    `ric`), and `rlh`;
  - viewport: `vw`, `vh`, `vi`, `vb`, `vmin`, `vmax`, and each with `s`, `l` or `d` in front (`svh`, `lvh`,
    `dvh`, …);
  - container: `cqw`, `cqh`, `cqi`, `cqb`, `cqmin`, `cqmax`;
  - absolute: `px`, `cm`, `mm`, `Q`, `in`, `pt`, `pc`.
- A `calc()`, `min()`, `max()`, `clamp()` or `var()` expression, in any letter case. What is inside the
  parentheses is not checked.

A number with any other suffix (`10foo`, `10deg`, `10s`) is not a length and gives the default.

`lh` gives the default too, although it is a CSS length unit. It is measured against the element's own line
height, and the outer element sets `line-height: 0`, so a size in `lh` would always compute to 0 and the
spinner would not be seen. `rlh` (the line height of the root element) is accepted.

### Attributes

- `role`: the outer element has `role="status"`. A `role` passed by the consumer replaces it (for example
  `role="presentation"` when the spinner sits inside the consumer's own live region); telling assistive
  technology that something is loading is then the consumer's part.
- `className` is added after the class `animal-loader-spinner`; it does not replace it. `data-species`,
  `data-variant`, `data-morph` and `data-behavior` passed by the consumer are ignored: these four always
  hold what is actually drawn.
- `children` and `dangerouslySetInnerHTML` are not accepted, because the component fills the outer element
  itself (React throws when `dangerouslySetInnerHTML` is set on an element that has children). The HTML
  attribute `prefix` is not accepted either: it does not reach the outer element.

## Species (`SpeciesInfo`)

| Field            | Type             | Meaning                                                                                                      |
| ---------------- | ---------------- | ------------------------------------------------------------------------------------------------------------ |
| `id`             | `string`         | Identifier (kebab-case). The same as the "species identifier" in the per-species spec                        |
| `group`          | `AnimalGroup`    | The group of animals: the folder of the species' file and a step of its import path (`reptiles`)             |
| `nameJa`         | `string`         | Japanese name                                                                                                |
| `nameEn`         | `string`         | English name                                                                                                 |
| `scientificName` | `string`         | Scientific name                                                                                              |
| `behaviors`      | `BehaviorInfo[]` | The behaviors that can be chosen. One or more. The first is the default                                      |
| `morphs`         | `MorphInfo[]`    | The morphs that can be chosen. One or more. The first is the default (the wild type, or the most common one) |
| `spec`           | `string`         | Directory name of the per-species spec (e.g. `002-leopard-gecko`)                                            |

- `SpeciesId` is the union type of the identifiers of the provided species, derived from `SPECIES`. It grows each time a species is
  added.
- `SPECIES` is a read-only array of `SpeciesInfo`, ordered by group (as in `src/core/groups.ts`), and by spec number within a group. `scripts/gen-registry.mjs`
  generates it from the `<SPECIES>_INFO` held by each species' file (`src/<group>/<id>.tsx`).
- `REPTILES` is the same list for one group, and `ReptileId` the union of its identifiers. Every other group gets
  its own. `AnimalGroup` is the union of the groups (`src/core/groups.ts`).
- Relationship: one species has one spinner component (`<species name in PascalCase>Spinner`) and one
  palette.

## Behavior (`BehaviorInfo`)

| Field                            | Type     | Meaning                                                                                                               |
| -------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------- |
| `id`                             | `string` | Identifier (kebab-case). The value passed to `behavior`. Unique within the species                                    |
| `nameJa`, `nameEn`               | `string` | Name                                                                                                                  |
| `descriptionJa`, `descriptionEn` | `string` | Description as a behavior observed in that species                                                                    |
| `cycleSeconds`                   | `number` | Length of one cycle (seconds, at normal speed). 2–6. The period of every motion in this behavior is a divisor of this |

## Morph (`MorphInfo`)

| Field              | Type     | Meaning                                                                                                                                                                                                |
| ------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `id`               | `string` | Identifier (kebab-case). The value passed to `morph`. Unique within the species. Usually a breed; for wild species it may be a sex, a life stage or a locality, stated as such in the per-species spec |
| `nameJa`, `nameEn` | `string` | Name (trade name)                                                                                                                                                                                      |

## Palette (`Palette`)

| Field       | Type                               | Meaning                                                                                                                                                       |
| ----------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `color`     | `Record<token, string>`            | The color of each token in color                                                                                                                              |
| `mono`      | `Record<token, "ink" \| "paper">`  | The assignment of each token in mono                                                                                                                          |
| `primary`   | token                              | The token replaced by the `color` prop (in color)                                                                                                             |
| `secondary` | token                              | The token replaced by the `secondaryColor` prop (in color)                                                                                                    |
| `morphs`    | `Record<morph, { color?, mono? }>` | The palette diff of each non-default morph (only the tokens written are replaced. A morph that removes the pattern also changes the mono assignment to `ink`) |

- Token names are decided per species (`body`, `spot`, `eye` and so on). `color` and `mono` hold all of the
  same tokens.
- The order of precedence is: the species' default → the morph's diff → the `color` and `secondaryColor`
  props.
- A token that a palette paints in the body's color (the pattern of a morph that has none: no spots, no
  stripes, no blotches; or a marking that only the other morphs show) does not repeat the body's hex. Its
  value points at the primary token (`spot: "var(--rs-body)"`), so the pattern stays hidden when the `color`
  prop replaces the primary token. A repeated hex would bring the pattern back in the morph's own body
  color. `secondaryColor` still replaces such a token when it is the secondary one: passing it asks for that
  color.
- They are passed to the outer element as `--rs-<token>`. In mono, `--rs-ink` and `--rs-paper` are also
  passed, and each token points to one of the two.

## State

The components hold no state (they use no hooks). Differences in display are determined only by the props and
the user's environment (text color, `color-scheme`, `prefers-reduced-motion`).
