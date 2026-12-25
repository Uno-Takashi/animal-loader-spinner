# Implementation Plan: Spinner core (PoC)

**Branch**: `001-spinner-core` (the spec directory name; git branches follow GitHub Flow and are cut per group of tasks) | **Date**: 2026-12-19 | **Spec**: [spec.md](./spec.md)

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

Build the foundation common to every species: a component that takes the common props (`loading`, `size`,
`variant`, `color`, `secondaryColor`, `speedMultiplier`, `label`, `morph`, `behavior`) and draws the frame,
the species metadata, a generic component that selects a species by name, the public catalog (Storybook), and
CI. A spinner is drawn with inline SVG and CSS animations written in a `<style>` inside that SVG. The only
runtime dependency is React, and consumers can use it with nothing but a named import. The artwork and motion
of each species are handled in the plans of the per-species specs (`specs/002-…` onward).

## Technical Context

**Language/Version**: TypeScript 7 (strict), React 18 or later
(development and verification use React 19)

**Primary Dependencies**: At runtime, React only (`peerDependencies`). For development, Vite 8 (library
mode), Storybook 11 (`@storybook/react-vite`), oxlint 1, oxfmt

**Storage**: N/A

**Testing**: Vitest 5 + Testing Library (jsdom). Server rendering uses `react-dom/server`. The appearance is
checked by capturing Storybook with Playwright (headless Chromium)

**Target Platform**: The current versions of the major browsers (Chrome, Edge, Firefox, Safari). It also
does not break under server rendering (Node)

**Project Type**: library (single package; pnpm)

**Performance Goals**: The motion is driven only by declarative animations of CSS `transform`, `opacity`,
`stroke-dashoffset` and the like, and no JavaScript runs every frame. The transfer size added when only one
species is used is 5 kB or less after compression (SC-005)

**Constraints**: Zero runtime dependencies (other than React), no CSS import, no hooks (so that no mismatch
with server rendering occurs), tree-shakeable (`sideEffects: false`). One module format (ESM) behind entries
whose conditions are `types` and `default`, so that `import` and `require` reach the same file (FR-031): one
entry for the package, one per group of animals, and a pattern for the species of each group (FR-042 to
FR-046; `research.md` §14). Relative specifiers in `src/` carry the `.js` extension, because `tsc` copies them into the type
definitions as written and Node-style resolution rejects them without it (FR-030; `research.md` §5)

**Scale/Scope**: PoC. About 30 spinner species × 2 display variants. The public names are one
component per species, one generic component, the metadata and the types

**Distribution**: The npm registry, as `animal-loader-spinner` (FR-032 to FR-038). Two checks run on the packed
archive before a change lands: `check:pack` (the file list against an allow-list, and the README as the
registry shows it) and `check:consumer` (the archive installed into three throwaway projects outside the
workspace: React 19, the last React 18, and the oldest supported React, `@types/react` and TypeScript). The
decisions are in `research.md` §12; who publishes and how is in `docs/publishing.md`

**Release**: A version is released by the tag `v<version>` on `main` (FR-039 to FR-041). The workflow
`Package / Release` (`.github/workflows/package-release.yml`) has two jobs. `build` has read access only: it
refuses a tag that must not be released, runs every check of `Package / CI` and `Package / Build` on the
tagged commit, packs once, runs `check:pack` and `check:consumer` on that tarball and hands it on. `publish`
runs in the GitHub environment `npm` (a required reviewer, tags `v*` only), installs nothing, and has the
two permissions a release needs: it publishes the tarball with npm trusted publishing (OIDC, no token;
provenance comes with it) unless the registry already has the version, then creates the GitHub release from
the version's section of `CHANGELOG.md`. The steps an agent follows are the skill
`.claude/skills/release/`; the decisions are in `research.md` §13

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

| Principle                         | Check                                                                                                                                                                                                                                                                                       | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a spec for the spinner core (001) and per-species specs (002 onward). This plan covers only the scope of 001                                                                                                                                                                       | PASS   |
| II. Biological Accuracy           | The spinner core has no artwork. The species metadata carries the behavior descriptions, and a test checks them against the per-species specs                                                                                                                                               | PASS   |
| III. A Standard Spinner (Drop-in) | Named imports only, React as the only dependency, props matched to react-spinners / react-loader-spinner, SSR-safe with no hooks, `sideEffects: false`                                                                                                                                      | PASS   |
| IV. Color and Mono                | The frame takes care of `variant` and the palette tokens (CSS custom properties). The mono default is `currentColor`                                                                                                                                                                        | PASS   |
| V. Accessibility                  | `role="status"` (unless the consumer passes a role of their own) with a label for screen readers, and `prefers-reduced-motion`, are handled in one place in the frame's CSS                                                                                                                 | PASS   |
| VI. Small, Verifiable Changes     | The tasks are split into PR-sized units (foundation, frame, CI, catalog, publishing). A capture script attaches videos and still images to PRs. A release changes `main` only through a pull request (the version and the changelog section); the tag is pushed after that PR's checks pass | PASS   |

Re-check after design (after Phase 1): no violations. Complexity Tracking is empty.

## Project Structure

### Documentation (this feature)

```text
specs/001-spinner-core/
├── plan.md              # This document
├── research.md          # Technology choices and their rationale
├── data-model.md        # Props, species, palette
├── quickstart.md        # Steps to run and verify
├── contracts/
│   └── public-api.md    # The public API and the contract for the rendered DOM
└── tasks.md             # Output of /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── index.ts                  # Every public name. Generated file
├── core/
│   ├── types.ts              # ReptileSpinnerProps, SpinnerVariant, SpeciesInfo, Palette
│   ├── normalize.ts          # Normalization of size and speedMultiplier
│   ├── palette.ts            # The palette and the color props as CSS custom properties
│   ├── baseCss.ts            # CSS common to every species (reduced motion, brightness change)
│   └── SpinnerFrame.tsx      # The frame (span[role=status] > svg > style + artwork). Turns the morph and behavior into SVG classes
├── species.ts                # The species list (SPECIES, SpeciesId). Generated file
├── spinners/
│   ├── <Species>.tsx         # Artwork and motion of each species (added by the per-species specs)
│   ├── <Species>.stories.tsx # Story of each species (added by the per-species specs)
│   ├── registry.ts           # Species identifier → component. Generated file
│   └── ReptileSpinner.tsx    # The generic component that selects a species by name
└── stories/
    ├── Gallery.stories.tsx   # The list of every species
    ├── Core.stories.tsx      # The common props, tried with the sample artwork
    ├── speciesStories.tsx    # What every species' story file has in common (meta, Showcase, Behaviors, Morphs)
    ├── speciesDocs.ts        # The description and the controls of a species' stories, from its metadata
    ├── argTypes.ts           # The controls and default args of the common props
    ├── Showcase.tsx          # The color and mono × light and dark layout, also used for PR captures
    ├── Variations.tsx        # The layout of every behavior or every morph of one species
    ├── theme.ts              # The frame size and the colors the layouts share
    └── fixtures/
        └── EggSpinner.tsx    # The sample artwork (an egg), also used by the core tests. Not published

tests/
├── frame.test.tsx            # The common props (loading, size, variant, color, speed, label, attribute passthrough)
├── baseCss.test.ts           # The common CSS (reduced motion)
├── ssr.test.tsx              # Server rendering and hydration
├── reptileSpinner.test.tsx   # The generic component, and the common props on every species
├── species.test.ts           # Completeness of the metadata, correspondence with the public names, how species files are written
├── stories.test.ts           # The title and the stories of each species' story file
├── package.test.ts           # package.json (dependencies, exports, metadata), the `.js` on relative specifiers in src/, CHANGELOG.md
├── setup.ts                  # Vitest setup
└── spinners/
    ├── helpers.ts            # The conventions every species follows, as assertions
    └── <species>.test.tsx    # Tests of each species (added by the per-species specs)

scripts/
├── gen-registry.mjs          # Generates the species list, the mapping and the public names from the species files
├── capture.mjs               # Records and captures Storybook stories (attached to PRs)
├── check-size.mjs            # Measures the compressed size when only one species is imported (SC-005, tree-shaking)
├── species-prefixes.mjs      # Shared by check-size and check-consumer: which species a bundle contains
├── pack.mjs                  # Shared by the two checks below: packs dist/ (refusing a missing or stale one) and reads a tarball
├── check-pack.mjs            # The packed file list against an allow-list, and the packed README's links (FR-032, FR-034)
├── check-consumer.mjs        # Installs the packed package into throwaway projects and uses it as an app would (FR-037, FR-038)
└── consumer/                 # The files check-consumer copies into those projects (ssr.mjs, typed.tsx)

CHANGELOG.md                  # What changed for users, per version (Keep a Changelog; not shipped)
docs/
├── publishing.md             # What is published where, what npm requires, the owner's one-time steps
└── images/gallery.png        # The README's picture (captured from the catalog; referenced by an absolute URL)

.storybook/                   # Storybook configuration
.github/workflows/
├── package-ci.yml            # Package / CI (format, lint, typecheck, test)
├── package-build.yml         # Package / Build (build, size, package check, pack check, consumer check, Storybook)
├── package-release.yml       # Package / Release (on a v* tag: every check, pack, publish to npm, GitHub release)
├── repo-ci.yml               # Repo / CI (the workflows, shell scripts and YAML, secrets, CodeQL)
└── storybook-deploy.yml      # Storybook / Deploy (GitHub Pages)
.claude/skills/release/       # The steps of a release (version, release PR, tag, verification, failures)
```

**Build output** (`dist/`, the only directory that ships besides `package.json`, `README.md` and
`LICENSE`): `index.js` (ESM from `vite build`, not minified, no source map) and the type definitions from
`tsc -p tsconfig.build.json` (`index.d.ts` and one `.d.ts` per source file, emitted with `module` and
`moduleResolution` `nodenext`; stories and fixtures are excluded). `check:package` checks the result with
publint and arethetypeswrong, `check:pack` checks the file list of the packed archive, and `check:consumer`
uses the archive from outside the workspace.

**Structure Decision**: A single package. The common foundation goes in `src/core/`, and the per-species
implementations go in `src/spinners/` as one file per species, corresponding one-to-one with the per-species
specs (`specs/00N-<species>/`). Stories sit next to the implementation.

## Complexity Tracking

No violations.
