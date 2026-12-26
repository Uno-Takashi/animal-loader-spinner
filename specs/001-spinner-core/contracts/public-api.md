# Contract: The public API and the rendered DOM

What consumers may rely on. Anything not listed here (internal class names, keyframes names, the structure
inside the SVG) changes without notice.

## Import

```tsx
import { LeopardGeckoSpinner } from "animal-loader-spinner";

<LeopardGeckoSpinner />;
```

- The package name is `animal-loader-spinner` (on the npm registry; public, unscoped). ESM. Type definitions
  are bundled.
- It can be imported at three depths (FR-043). A name is the same component, value or type at each of them,
  and a wider path has every name of the narrower ones:

  | Path                                 | Example                                        | What it gives                                                                                                     |
  | ------------------------------------ | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
  | `animal-loader-spinner`              | `animal-loader-spinner`                        | Every group, `SPECIES`, `AnimalSpinner`                                                                           |
  | `animal-loader-spinner/<group>`      | `animal-loader-spinner/reptiles`               | The species of the group, their metadata as a list, a component that picks one of them by name                    |
  | `animal-loader-spinner/<group>/<id>` | `animal-loader-spinner/reptiles/leopard-gecko` | One species: the component, its metadata, its morph and behavior types. No other species' file is loaded (FR-045) |

  `<group>` is the `group` and `<id>` the `id` of the species' metadata. Groups today: `reptiles`, `amphibians`, `mammals`, `insects`, `birds`, `fishes`, `arachnids`, `mollusks`, `jellyfishes`, `crustaceans`.

- No CSS import, Provider or initialization is needed.
- `peerDependencies`: `react >=18`. There are no other runtime dependencies.

## Requirements (FR-038)

| What           | Supported                                                                 | Why this floor                                                                                 |
| -------------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| React          | 18.0.0 and later (18 and 19 are checked)                                  | The peer range. The components use only `react/jsx-runtime`                                    |
| TypeScript     | 5.0 and later, under `moduleResolution` `bundler`, `node16` or `nodenext` | 5.0 is the first version with `bundler`                                                        |
| `@types/react` | 18.2.6 and later                                                          | The type definitions name `React.JSX`, which 18.2.5 and earlier do not have (31 errors TS2694) |
| Module system  | ES modules; `require` where the runtime can require ES modules            | See "Package" below                                                                            |

`scripts/check-consumer.mjs` installs exactly these floors in one of its projects (React 18.0.0,
`@types/react` 18.2.6, TypeScript 5.0.2), so a change that raises one of them fails `Package / Build`.
Raising the React floor is a breaking change; raising the TypeScript or `@types/react` floor is at least a
minor version and is listed in the changelog under "Changed" (see "Versioning promise").

## Package (module format and `exports`)

```json
{
  "type": "module",
  "sideEffects": false,
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "default": "./dist/index.js"
    },
    "./reptiles": {
      "types": "./dist/reptiles.d.ts",
      "default": "./dist/reptiles.js"
    },
    "./reptiles/*": {
      "types": "./dist/reptiles/*.d.ts",
      "default": "./dist/reptiles/*.js"
    },
    "./amphibians": {
      "types": "./dist/amphibians.d.ts",
      "default": "./dist/amphibians.js"
    },
    "./amphibians/*": {
      "types": "./dist/amphibians/*.d.ts",
      "default": "./dist/amphibians/*.js"
    },
    "./mammals": {
      "types": "./dist/mammals.d.ts",
      "default": "./dist/mammals.js"
    },
    "./mammals/*": {
      "types": "./dist/mammals/*.d.ts",
      "default": "./dist/mammals/*.js"
    },
    "./insects": {
      "types": "./dist/insects.d.ts",
      "default": "./dist/insects.js"
    },
    "./insects/*": {
      "types": "./dist/insects/*.d.ts",
      "default": "./dist/insects/*.js"
    },
    "./birds": {
      "types": "./dist/birds.d.ts",
      "default": "./dist/birds.js"
    },
    "./birds/*": {
      "types": "./dist/birds/*.d.ts",
      "default": "./dist/birds/*.js"
    },
    "./fishes": {
      "types": "./dist/fishes.d.ts",
      "default": "./dist/fishes.js"
    },
    "./fishes/*": {
      "types": "./dist/fishes/*.d.ts",
      "default": "./dist/fishes/*.js"
    },
    "./arachnids": {
      "types": "./dist/arachnids.d.ts",
      "default": "./dist/arachnids.js"
    },
    "./arachnids/*": {
      "types": "./dist/arachnids/*.d.ts",
      "default": "./dist/arachnids/*.js"
    },
    "./mollusks": {
      "types": "./dist/mollusks.d.ts",
      "default": "./dist/mollusks.js"
    },
    "./mollusks/*": {
      "types": "./dist/mollusks/*.d.ts",
      "default": "./dist/mollusks/*.js"
    },
    "./jellyfishes": {
      "types": "./dist/jellyfishes.d.ts",
      "default": "./dist/jellyfishes.js"
    },
    "./jellyfishes/*": {
      "types": "./dist/jellyfishes/*.d.ts",
      "default": "./dist/jellyfishes/*.js"
    },
    "./crustaceans": {
      "types": "./dist/crustaceans.d.ts",
      "default": "./dist/crustaceans.js"
    },
    "./crustaceans/*": {
      "types": "./dist/crustaceans/*.d.ts",
      "default": "./dist/crustaceans/*.js"
    },
    "./package.json": "./package.json"
  }
}
```

- One module format: ES modules, one per source file. There is no CommonJS build.
- Each group has an entry and a pattern for its species. A group is added to `exports` with its first species.
- An entry has two conditions, `types` first and then `default`. `default` (not `import`) is what lets
  both ways of loading reach the same file:
  - `import { … } from "animal-loader-spinner"` and `await import("animal-loader-spinner")`.
  - `require("animal-loader-spinner")` on a runtime that can require ES modules (in Node.js, one where
    `process.features.require_module` is `true`; the module has no top-level `await`, which that needs).
    On a runtime that cannot, `require` fails with the runtime's own error; use `import()` there.
    TypeScript draws the same line for a CommonJS file (`.cts`, or `.ts` in a package that is not
    `"type": "module"`): under `module` `nodenext` it may `require` or import the package, and under
    `module` `node16` the compiler rejects that (TS1471, TS1479) and only `await import()` is accepted.
    ES module files are not affected.
- The type definitions resolve under TypeScript's `moduleResolution` `bundler`, `node16` and `nodenext`,
  also with `skipLibCheck: false` (FR-030). They are separate `.d.ts` files next to the modules, and
  every relative specifier inside them carries its `.js` extension.
- No source map is shipped. The JavaScript is not minified, so it can be read and stepped through as it is.
- Any other path (`animal-loader-spinner/dist/…`, `…/core/…`, `…/registry/…`) is not part of the contract, and
  `exports` does not expose it (FR-046).

## What the package contains (FR-032)

```text
package.json
README.md
LICENSE
dist/**/*.js           the ES modules, one per source file, not minified
dist/**/*.d.ts         their type definitions
```

Nothing else: no stories, sample artwork, tests, sources, source maps, specs, changelog or dotfiles.
`scripts/check-pack.mjs` compares the packed file list with this list. `CHANGELOG.md` stays in the
repository; the release notes on GitHub are taken from it.

`package.json` also carries `main` (`./dist/index.js`, for tools that do not read `exports`), `homepage`
(the catalog), `bugs` and `repository` (FR-033), and `publishConfig.access` `public`. `publishConfig` holds
nothing else: in particular not `provenance`, which would make a publish from a person's computer fail (the
first version is published that way; see `docs/publishing.md`).

## Public names

| Name                                                                        | Kind      | From           | Description                                                                                                                                               |
| --------------------------------------------------------------------------- | --------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<Species>Spinner`                                                          | Component | Every depth    | The spinner of each species, one per per-species spec (`LeopardGeckoSpinner`, `BeardedDragonSpinner`, …). The full list is in the README and in `SPECIES` |
| `<SPECIES>_INFO`                                                            | Constant  | Every depth    | The metadata of that species (`LEOPARD_GECKO_INFO`; [data-model.md](../data-model.md))                                                                    |
| `<Species>Morph`, `<Species>Behavior`                                       | Type      | Every depth    | The names of the morphs and behaviors of that species (`LeopardGeckoMorph`)                                                                               |
| `REPTILES`                                                                  | Constant  | Group, package | The metadata of the group's species, in spec number order                                                                                                 |
| `ReptileSpinner`                                                            | Component | Group, package | Picks a species of the group with `species`. It imports every species of the group                                                                        |
| `ReptileId`, `ReptileSpinnerByNameProps`                                    | Type      | Group, package | The identifiers of the group's species, and the props of `ReptileSpinner`                                                                                 |
| `SPECIES`                                                                   | Constant  | Package        | The metadata of every species, group by group, in spec number order within each                                                                           |
| `AnimalSpinner`                                                             | Component | Package        | Picks any species with `species`. It imports every species, so tree-shaking does not apply                                                                |
| `SpeciesId`, `AnimalSpinnerByNameProps`                                     | Type      | Package        | The identifiers of every species, and the props of `AnimalSpinner`                                                                                        |
| `AnimalSpinnerProps`                                                        | Type      | Every depth    | The common props                                                                                                                                          |
| `AnimalGroup`, `SpeciesInfo`, `BehaviorInfo`, `MorphInfo`, `SpinnerVariant` | Type      | Group, package | The common types                                                                                                                                          |

The table shows the names of the reptiles; every group has the same four. They come from its folder and from its singular in `src/core/groups.ts`: `amphibians` and
`Amphibian` give `AMPHIBIANS`, `AmphibianSpinner` and `AmphibianId`. `AnimalSpinnerProps` is exported at
every depth, so that an app that emits declarations can name the props of a spinner it wraps.

## Props

Every `<Species>Spinner` takes the same props. Only the types of `morph` and `behavior` differ per species
(`LeopardGeckoSpinner` is `AnimalSpinnerProps<LeopardGeckoMorph, LeopardGeckoBehavior>`).
`AnimalSpinner` adds `species: SpeciesId` to these (`ReptileSpinner` adds `species: ReptileId`) and accepts `morph` and `behavior` as strings
(a name the species does not have falls back to the default). The types prevent an unknown `species`; if one
arrives at runtime, nothing is rendered.

```ts
interface AnimalSpinnerProps<
  Morph extends string = string,
  Behavior extends string = string,
> extends Omit<
  React.HTMLAttributes<HTMLSpanElement>,
  "color" | "children" | "dangerouslySetInnerHTML" | "prefix"
> {
  loading?: boolean; // default true. Returns null when false
  size?: number | string; // default 64. Numbers are px; strings are CSS lengths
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

- `size` strings: a positive number with `%` or a CSS length unit (`2rem`, `10dvh`, `5cqi`, `2rlh`; unit
  names in any letter case), or a `calc()`, `min()`, `max()`, `clamp()` or `var()` expression. Any other
  string gives the default size. Every CSS length unit is accepted except `lh`, which would compute to 0 on
  the outer `span` (the full list and the reason are in data-model.md, "Size strings").
- `color` and `secondaryColor`: an empty string is the same as not passing the prop, in color and in mono.
- Three attributes of `span` are left out of the type because they cannot work: `children` and
  `dangerouslySetInnerHTML` (the component fills the outer `span` itself; React throws on the latter) and
  `prefix` (it does not reach the outer `span`).

## Rendered DOM

```html
<span
  class="animal-loader-spinner (the consumer's className)"
  role="status"
  data-species="leopard-gecko"
  data-variant="color"
  data-morph="normal"
  data-behavior="tail-wave"
  style="display:inline-block; position:relative; width:64px; height:64px; line-height:0; vertical-align:middle; --rs-speed:1; --rs-…"
>
  <svg
    class="rs-svg …"
    viewBox="0 0 100 100"
    width="100%"
    height="100%"
    aria-hidden="true"
    focusable="false"
  >
    <style>…</style>
    …
  </svg>
  <span style="(visually hidden)">Loading…</span>
</span>
```

The classes of the `svg` are internal: they change without notice.

What may be relied on:

- The outer element is a `span`. The consumer's attributes (`data-testid`, `id`, `aria-*`, events and so on)
  are put on the outer `span`.
- `role` is `status` unless the consumer passes `role`; a `role` that is passed replaces it (for example
  `role="presentation"` for a spinner inside the consumer's own live region). Telling assistive technology
  that something is loading is then the consumer's part.
- The class `animal-loader-spinner`, and `data-species` (the species identifier), `data-variant` (`color` /
  `mono`), `data-morph` and `data-behavior` (the morph and behavior actually used; when an unknown name is
  passed, these hold the default name). The consumer cannot override these: `className` is added after
  `animal-loader-spinner`, and a `data-species`, `data-variant`, `data-morph` or `data-behavior` that is passed is
  ignored.
- The outer size is a square of `size`, with `display: inline-block` and `vertical-align: middle`. The
  consumer's `style` takes precedence.
- The label exists as the text of a visually hidden `span` inside the outer `span` (with Testing Library it
  can be found with `getByText("Loading…")`).
- Nothing is rendered when `loading={false}`.
- The components use no hooks. They can be used under server rendering and from React Server Components.

## Overriding colors (CSS)

Besides `color` and `secondaryColor`, the default mono cut-out color can be changed with CSS.

```css
.dark-panel {
  --animal-loader-spinner-paper: #111;
}
```

- `--animal-loader-spinner-paper`: the default mono cut-out color (`Canvas` when unset). When `secondaryColor` is
  passed (and is not an empty string), that takes precedence.

## Response to the user's environment

| Environment                      | Response                                                                                                 |
| -------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Text color (`color`)             | In mono, when `color` is not passed (or is an empty string), the spinner is drawn in that color          |
| `prefers-reduced-motion: reduce` | Stops the movement of each part of the artwork and keeps only a gentle change in brightness of the whole |

## Versioning promise (FR-035)

Semantic Versioning. What counts as which kind of change:

| Change                                                                                                                                                       | While `0.x` | From `1.0.0` |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- | ------------ |
| A fix to artwork, motion, accessibility or types; an update a consumer cannot see                                                                            | patch       | patch        |
| A new species, morph, behavior or prop; a visible change to a species' artwork or motion                                                                     | minor       | minor        |
| Breaking: a removed or renamed public name, prop, import path, group, species id, morph id or behavior id; a higher minimum React; a changed `exports` shape | minor       | major        |

- While the version is `0.x`, the promises written here may still change, in a minor version. When they
  change, the spec and this document are fixed in the same PR, and the change is listed in `CHANGELOG.md`
  under "Changed" or "Removed".
- A published version is never changed or published again. A fix is a new version.
- Versions have the form `X.Y.Z`. Pre-release versions (such as `0.2.0-rc.1`) are not published, and
  neither is a version lower than the newest published one: a fix is the next version after the newest
  (FR-039).
- Every change a consumer can see is recorded in `CHANGELOG.md` under "Unreleased" in the PR that makes it
  (FR-036).
