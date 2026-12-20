# Contract: The public API and the rendered DOM

What consumers may rely on. Anything not listed here (internal class names, keyframes names, the structure
inside the SVG) changes without notice.

## Import

```tsx
import { LeopardGeckoSpinner } from "reptiles-spinner";

<LeopardGeckoSpinner />
```

- The package name is `reptiles-spinner`. The only entry point is `.`. ESM. Type definitions are bundled.
- No CSS import, Provider or initialization is needed.
- `peerDependencies`: `react >=18`. There are no other runtime dependencies.

## Public names

| Name | Kind | Description |
| --- | --- | --- |
| `<Species>Spinner` | Component | The spinner of each species. Added by the per-species specs (`LeopardGeckoSpinner`, `BeardedDragonSpinner`, `VeiledChameleonSpinner`, `CornSnakeSpinner`, `HermannTortoiseSpinner`, `JapaneseGeckoSpinner`) |
| `ReptileSpinner` | Component | The generic component that selects a species with `species`. It imports every species, so tree-shaking does not apply |
| `SPECIES` | Constant | The array of species metadata ([data-model.md](../data-model.md)) |
| `ReptileSpinnerProps`, `SpeciesId`, `SpeciesInfo`, `BehaviorInfo`, `MorphInfo`, `SpinnerVariant` | Type | |
| `<Species>Morph`, `<Species>Behavior` | Type | The names of the morphs and behaviors that can be chosen for that species (e.g. `LeopardGeckoMorph`) |

## Props

Every `<Species>Spinner` takes the same props. Only the types of `morph` and `behavior` differ per species
(`LeopardGeckoSpinner` is `ReptileSpinnerProps<LeopardGeckoMorph, LeopardGeckoBehavior>`).
`ReptileSpinner` adds `species: SpeciesId` to these and accepts `morph` and `behavior` as strings
(a name the species does not have falls back to the default).

```ts
interface ReptileSpinnerProps<Morph extends string = string, Behavior extends string = string>
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "color" | "children"> {
  loading?: boolean; // default true. Returns null when false
  size?: number | string; // default 64. Numbers are px
  variant?: "color" | "mono"; // default "color"
  morph?: Morph; // defaults to the species' first morph
  behavior?: Behavior; // defaults to the species' first behavior
  color?: string;
  secondaryColor?: string;
  speedMultiplier?: number; // default 1
  label?: string; // default "Loading…"
}
```

The meanings and the handling of invalid values are in [data-model.md](../data-model.md). `loading`, `color`,
`size` and `speedMultiplier` have the same names and meanings as in react-spinners, and `secondaryColor` the
same as in react-loader-spinner.

## Rendered DOM

```html
<span
  class="reptiles-spinner (the consumer's className)"
  role="status"
  data-species="leopard-gecko"
  data-variant="color"
  data-morph="normal"
  data-behavior="tail-wave"
  style="display:inline-block; width:64px; height:64px; line-height:0; position:relative; --rs-speed:1; --rs-…"
>
  <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true" focusable="false">
    <style>…</style>
    …
  </svg>
  <span style="(visually hidden)">Loading…</span>
</span>
```

What may be relied on:

- The outer element is a `span` with `role="status"`. The consumer's attributes (`data-testid`, `id`,
  `aria-*`, events and so on) are put on the outer `span`.
- The class `reptiles-spinner`, and `data-species` (the species identifier), `data-variant` (`color` /
  `mono`), `data-morph` and `data-behavior` (the morph and behavior actually used; when an unknown name is
  passed, these hold the default name).
- The outer size is a square of `size`, with `display: inline-block`. The consumer's `style` takes
  precedence.
- The label exists as the text of a visually hidden `span` inside the outer `span` (with Testing Library it
  can be found with `getByText("Loading…")`).
- Nothing is rendered when `loading={false}`.
- The components use no hooks. They can be used under server rendering and from React Server Components.

## Overriding colors (CSS)

Besides `color` and `secondaryColor`, the default mono cut-out color can be changed with CSS.

```css
.dark-panel {
  --reptiles-spinner-paper: #111;
}
```

- `--reptiles-spinner-paper`: the default mono cut-out color (`Canvas` when unset). When `secondaryColor` is
  passed, that takes precedence.

## Response to the user's environment

| Environment | Response |
| --- | --- |
| Text color (`color`) | In mono, when `color` is not passed, the spinner is drawn in that color |
| `prefers-reduced-motion: reduce` | Stops the movement of each part of the artwork and keeps only a gentle change in brightness of the whole |

## Versioning promise

While this is a PoC (`0.x`), the promises written here may also change. When they change, the spec and this
document are fixed in the same PR.
