# Data Model: Spinner core (PoC)

No data is stored. What is defined here is the props the components take and the static definitions the
library holds.

## Spinner props (`ReptileSpinnerProps`)

| Field | Type | Default | Meaning | Invalid values |
| --- | --- | --- | --- | --- |
| `loading` | `boolean` | `true` | Renders nothing (`null`) when false | — |
| `size` | `number \| string` | `64` | One side of the square. Numbers are px. Strings are CSS lengths (`2rem`, `48px`, `100%`) | Negative, 0, not a number, unitless string → default |
| `variant` | `"color" \| "mono"` | `"color"` | Color or mono | Prevented by the types. `"color"` if one arrives at runtime |
| `morph` | Per-species names | The species' first morph | Morph (the color and pattern of a variety) | A name the species does not have → default |
| `behavior` | Per-species names | The species' first behavior | Behavior (the kind of motion) | A name the species does not have → default |
| `color` | `string` | — | Mono: the drawing color (default `currentColor`). Color: replaces the color of the main token | — |
| `secondaryColor` | `string` | — | Mono: the cut-out color (default `Canvas`). Color: replaces the color of the second token | — |
| `speedMultiplier` | `number` | `1` | Multiplier for the speed of the motion | 0 or less, not finite → `1` |
| `label` | `string` | `"Loading…"` | The label read by assistive technology | — |
| `className`, `style`, other attributes | Attributes of `span` | — | Passed to the outer element. `style` takes precedence over the component's defaults | — |

## Species (`SpeciesInfo`)

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | `SpeciesId` | Identifier (kebab-case). The same as the "species identifier" in the per-species spec |
| `nameJa` | `string` | Japanese name |
| `nameEn` | `string` | English name |
| `scientificName` | `string` | Scientific name |
| `behaviors` | `BehaviorInfo[]` | The behaviors that can be chosen. One or more. The first is the default |
| `morphs` | `MorphInfo[]` | The morphs that can be chosen. One or more. The first is the default (the wild type, or the most common one) |
| `spec` | `string` | Directory name of the per-species spec (e.g. `002-leopard-gecko`) |

- `SpeciesId` is the union type of the identifiers of the provided species. It grows each time a species is
  added.
- `SPECIES` is a read-only array of `SpeciesInfo`, ordered by spec number. `scripts/gen-registry.mjs`
  generates it from the `<SPECIES>_INFO` held by each species' file (`src/spinners/<Species>.tsx`).
- Relationship: one species has one spinner component (`<species name in PascalCase>Spinner`) and one
  palette.

## Behavior (`BehaviorInfo`)

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | `string` | Identifier (kebab-case). The value passed to `behavior`. Unique within the species |
| `nameJa`, `nameEn` | `string` | Name |
| `descriptionJa`, `descriptionEn` | `string` | Description as a behavior observed in that species |
| `cycleSeconds` | `number` | Length of one cycle (seconds, at normal speed). 2–6. The period of every motion in this behavior is a divisor of this |

## Morph (`MorphInfo`)

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | `string` | Identifier (kebab-case). The value passed to `morph`. Unique within the species. Usually a breed; for wild species it may be a sex, a life stage or a locality, stated as such in the per-species spec |
| `nameJa`, `nameEn` | `string` | Name (trade name) |

## Palette (`Palette`)

| Field | Type | Meaning |
| --- | --- | --- |
| `color` | `Record<token, string>` | The color of each token in color |
| `mono` | `Record<token, "ink" \| "paper">` | The assignment of each token in mono |
| `primary` | token | The token replaced by the `color` prop (in color) |
| `secondary` | token | The token replaced by the `secondaryColor` prop (in color) |
| `morphs` | `Record<morph, { color?, mono? }>` | The palette diff of each non-default morph (only the tokens written are replaced. A morph that removes the pattern also changes the mono assignment to `ink`) |

- Token names are decided per species (`body`, `spot`, `eye` and so on). `color` and `mono` hold all of the
  same tokens.
- The order of precedence is: the species' default → the morph's diff → the `color` and `secondaryColor`
  props.
- They are passed to the outer element as `--rs-<token>`. In mono, `--rs-ink` and `--rs-paper` are also
  passed, and each token points to one of the two.

## State

The components hold no state (they use no hooks). Differences in display are determined only by the props and
the user's environment (text color, `color-scheme`, `prefers-reduced-motion`).
