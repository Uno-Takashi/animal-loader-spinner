# Research: Spinner core (PoC)

## 1. Existing standard spinner libraries

What was studied (README and source as of 2026-12-19):

| Library | How it is imported | Common props | Implementation | Assistive technology |
| --- | --- | --- | --- | --- |
| [react-spinners](https://github.com/davidhu2000/react-spinners) | `import { ClipLoader } from "react-spinners"`. No CSS import | `loading` (default `true`; `null` when false), `color` (default `#000000`), `size` (numbers are px), `speedMultiplier` (default `1`), `cssOverride`, remaining attributes are passed to the element | Inline style on a `span`. Keyframes are added to `document.head` as a `<style>` when the module loads (not added on the server) | `aria-*` and `data-*` can be passed (no default role) |
| [react-loader-spinner](https://github.com/mhnpd/react-loader-spinner) | `import { Oval } from "react-loader-spinner"`. No CSS import | `visible` (default `true`), `height`, `width`, `color`, `secondaryColor` (two-color ones), `ariaLabel`, `wrapperStyle`, `wrapperClass` | Inline SVG. Animated with SMIL (`<animateTransform>`) | `ariaLabel` |

**Decision**: Match the prop names to react-spinners (`loading`, `color`, `size`, `speedMultiplier`; the
remaining attributes are passed to the outer element). The second color is react-loader-spinner's
`secondaryColor`. The only props added on our own are `variant` (color / mono) and `label`. There is no
`cssOverride`; the standard `style` and `className` are accepted instead.

**Rationale**: react-spinners is the most widely used, and the meanings of `loading` and `speedMultiplier`
coincide directly with the requirements of the spec. Props do not need to be rewritten when switching over.

**Alternatives considered**: `visible` / `height` / `width` (react-loader-spinner) — the spec fits the
spinner inside a square, so a single `size` is enough.

## 2. Rendering and motion approach

**Decision**: Inline SVG (`viewBox="0 0 100 100"`) and CSS `@keyframes` written in a `<style>` inside that
SVG. Components are pure functions that use no hooks.

**Rationale**:

- The server-rendered HTML contains both the artwork and the motion, so it moves without waiting for
  hydration and no mismatch occurs (FR-017). With react-spinners' approach of adding to `<head>` on load, the
  keyframes are missing right after server rendering.
- No CSS import is needed (FR-002).
- `prefers-reduced-motion` can be handled with a media query (FR-016). SMIL cannot handle it.
- The speed can be applied to everything with a single CSS custom property (`--rs-speed`)
  (`animation-duration: calc(4s / var(--rs-speed))`).
- With no hooks, it can be used as is from React Server Components.

**Alternatives considered**:

- SMIL (`<animate>`): good at morphing shapes (`d`), but reduced motion and the speed multiplier are hard to
  handle.
- JavaScript (`requestAnimationFrame` / Web Animations API): needs an effect and does not move under server
  rendering.
- Shipping a separate CSS file: this would require an import, which goes against constitution III.
- React 19's `<style href precedence>` (deduplication): not available in React 18. Placing many spinners of
  the same species side by side is not an expected use, so duplication is tolerated.
- Lottie / video: adds dependencies and size, and the colors cannot be changed.

**Caution**: The class names and keyframes names in a `<style>` inside an SVG are shared across the whole
document. Everything gets the prefix `rs-<species abbreviation>-`, so that placing several spinners of the
same species only overlays identical definitions. Do not write `<`, `>` or `&` in the CSS string (it sits
where it is parsed as HTML).

## 3. Colors (color and mono)

**Decision**: Define palette tokens per species (body, markings, eyes and so on) and pass them to the outer
element as CSS custom properties (`--rs-<token>`). The artwork is filled with `fill: var(--rs-<token>)`.

- Color: the tokens hold the species' body colors. `color` replaces the main token (body), and
  `secondaryColor` replaces the second token (markings and so on).
- Mono: each token is assigned to either "ink" or "paper". Ink is `color` (default `currentColor`), and paper
  is `secondaryColor` (default `Canvas`, the background color that follows the page's `color-scheme`).

**Rationale**: The default mono is a silhouette in the single surrounding text color (FR-008). The details
(markings, eyes) are cut out in the paper color. Even when the paper color differs from the actual
background, the silhouette can still be made out. Pages that paint their background in a custom color get
clean cut-outs by passing the background color as `secondaryColor`.

**Alternatives considered**: Making the details truly transparent with an SVG `mask` — this cuts out
correctly on any background, but the structure of the artwork then differs between color and mono, doubling
the per-species implementation. Not adopted for the PoC.

## 4. Assistive technology and reduced motion

**Decision**: The outer element is `<span role="status">`, with visually hidden label text (default
`Loading…`) inside it. The SVG has `aria-hidden="true"`. Under `@media (prefers-reduced-motion: reduce)`,
the animations of each part of the artwork are stopped, and only a gentle change in brightness of the whole
SVG (opacity 1 → 0.55 → 1, 2.4 seconds) is kept.

**Rationale**: `role="status"` is implicitly `aria-live="polite"`, and the text inside is read (the same
shape as Bootstrap's spinner). With `aria-label` alone, some assistive technology does not read it. When
stopped, what remains is "the artwork with no animation", so the "rest pose" defined by each per-species spec
is made the base pose of the artwork.

## 5. Build and distribution

**Decision**: Emit ESM with Vite 8's library mode and emit type definitions with `tsc`. `package.json` has
`"type": "module"`, `exports` (only `.`), `"sideEffects": false` and `peerDependencies: react >=18`.

**Rationale**: Storybook (`@storybook/react-vite`) and the tests (Vitest) use Vite, so one tool is enough.
The consumer's bundler can drop unused species from ESM with `sideEffects: false` (FR-019).

**Alternatives considered**: tsdown / tsup — dedicated to libraries with short configuration, but they add a
tool separate from Vite. Also emitting CJS — current bundlers and Node can read ESM, so it is not emitted for
the PoC.

**Verification**: `scripts/check-size.mjs` bundles, with esbuild, an entry that imports only one species from
the built ESM (React is external), and checks that the compressed size is 5 kB or less (SC-005) and that the
identifiers of other species are not included (FR-019). The `exports` and types of the published package are
checked with publint.

## 6. Tests

**Decision**: Vitest + Testing Library (jsdom) check the common props, the metadata and server rendering.
Motion (CSS animation) does not run in jsdom, so for each species "the CSS has keyframes for the signature
motion" and "there are no elements that must not be drawn" are checked through strings and the DOM, and the
appearance is checked by a person from Storybook captures taken with Playwright (attached to the PR).

**Rationale**: Whether the appearance is correct cannot be fully judged automatically. What can be guarded
automatically (the meaning of the props, the structure, the prohibitions) is separated from what is checked
with images.

## 7. Catalog (Storybook) and publishing

**Decision**: Storybook 11 (`@storybook/react-vite`). A story per species (whose props can be operated) and
a list of every species (Gallery). A push to `main` deploys to GitHub Pages (`Storybook / Deploy`).

**Rationale**: A requirement of the request. Storybook's static build uses relative paths, so it works as is
under a Pages subpath.

## 8. Captures (PR images and videos)

**Decision**: `scripts/capture.mjs` serves the built Storybook, opens the story's iframe with Playwright, and
takes a video (webm) and a still image (png). What is captured is the Showcase, which lays out "color and
mono × light background and dark background".

**Rationale**: Constitution VI (an image or video on every PR). Per-species PRs can leave evidence with the
same composition.

## 9. Lint and formatting

**Decision**: ESLint 10 (flat config) + typescript-eslint + eslint-plugin-react-hooks +
eslint-plugin-storybook, with Prettier 3 for formatting.

**Rationale**: The most widely used combination, and it lines up with the same author's other repository
(d-party).

## 10. CI

**Decision**: Following d-party's naming (`<Scope> / <Kind>`), add `Package / CI` (format, lint, typecheck,
test), `Package / Build` (build, size, publint, Storybook build) and `Storybook / Deploy` (Pages). Add
`javascript-typescript` to CodeQL in `Repo / CI`.

**Rationale**: A requirement of the request (the naming is the same as d-party). The division of roles is
also the same: `CI` is lint, types and tests, and `Build` is whether the shipped artifacts build.

## 11. Selecting morphs and behaviors

**Decision**: The props are `morph` and `behavior`. The frame (`SpinnerFrame`) turns the selected names into
`data-morph` and `data-behavior` on the outer element and into the SVG classes `rs-<abbreviation>-m-<morph>`
and `rs-<abbreviation>-b-<behavior>`.

- A **morph** is expressed as a palette diff (`Palette.morphs`). Only the tokens written are replaced, and a
  morph that removes the pattern sets the spot token to the same color as the body (`ink` in mono). When the
  shape of the pattern itself needs to change, the species' CSS shows and hides elements under
  `rs-<abbreviation>-m-<morph>`.
- A **behavior** is switched by the species' CSS writing its motion rules under
  `rs-<abbreviation>-b-<behavior>`. There is one artwork (the SVG elements) regardless of the behavior. The
  artwork with no animation is the "rest pose" for every behavior.
- Per-species components narrow the types of `morph` and `behavior` to that species' names. The generic
  component accepts strings and falls back to the default for unknown names.

**Rationale**: Both switch with CSS alone, so no hooks are needed and they work as is under server rendering.
Because there is no artwork per behavior, adding options does not grow the bundle much. The names were taken
from keepers' vocabulary (morph) and from the theme of this library (behavior).

**Alternatives considered**: The name `animation` — easily confused with the CSS term. A separate component
per behavior (`LeopardGeckoTailWaveSpinner`) — too many public names, and hard to switch from the generic
component that selects a species by name. Expressing morphs as `color` values — cannot express the presence
or absence of a pattern.
