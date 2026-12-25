---
description: "Task list for 001-spinner-core"
---

# Tasks: Spinner core (PoC)

**Input**: Design documents from `/specs/001-spinner-core/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/public-api.md, quickstart.md

**Tests**: Following constitution VI (a PR that adds behavior also adds tests), test tasks are included.

**Organization**: Tasks are grouped by user story. Alongside that, the small GitHub Flow PR units ("PR units"
below) are shown. The artwork and motion of each species are handled in the tasks of the per-species specs
(`specs/002-…` to `007-…`).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (a different file, with no dependency on an unfinished task)
- **[Story]**: Which user story the task belongs to (US1–US5)

## PR units

| PR                   | Contents                                                                                                                                                                                       | Tasks      |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| A                    | Package foundation (pnpm, TypeScript, lint, build, test configuration)                                                                                                                         | T001–T007  |
| B                    | Package CI (`Package / CI`, `Package / Build`)                                                                                                                                                 | T008–T012  |
| C                    | The frame (common props, color and mono, accessibility) and tests                                                                                                                              | T013–T030  |
| D                    | Catalog (Storybook) and the capture script                                                                                                                                                     | T031–T036  |
| E                    | Publishing the catalog (`Storybook / Deploy`)                                                                                                                                                  | T037–T039  |
| The 002 PR           | Species metadata and the generic component (landed together with the first species)                                                                                                            | T040–T044  |
| Preparation          | Preparing to scale to 30 species (generating the species registry, the `add-species` skill)                                                                                                    | T048, T049 |
| Morphs and behaviors | The `morph` and `behavior` props, and reflecting them in the metadata and catalog                                                                                                              | T050–T058  |
| Last                 | README and polish                                                                                                                                                                              | T045–T047  |
| Consumers            | The package's types and entry point work for every consumer (FR-030, FR-031)                                                                                                                   | T059–T067  |
| Props                | The props do what `data-model.md` and `contracts/public-api.md` say (`size` units, empty colors, `role`, the attributes the type accepts)                                                      | T068–T076  |
| Pattern-free morphs  | A palette without a pattern stays without it when `color` is passed (FR-028; `Palette` in `data-model.md`)                                                                                     | T077–T082  |
| Distribution         | Everything the npm registry needs except the release workflow: the package's metadata, the changelog, the README as the registry's page, the pack check and the consumer check (FR-032–FR-038) | T083–T092  |
| Release              | The release workflow (`Package / Release`) and the `release` skill (FR-039–FR-041)                                                                                                             | T093–T100  |
| Import by group      | One module per species, entries per group and species, names after animals (FR-042–FR-046)                                                                                                     | T101–T106  |

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Get to a state where it builds as a package and the checks run (PR A)

- [x] T001 Create `package.json` (`name: animal-loader-spinner`, `type: module`, `exports`, `sideEffects: false`, `peerDependencies: react >=18`, `packageManager`, scripts: `build` `typecheck` `lint` `format` `format:check` `test`) and `pnpm-workspace.yaml` (`minimumReleaseAge: 1440`, `allowBuilds`)
- [x] T002 [P] Create the TypeScript configuration: `tsconfig.json` (strict, for development) and `tsconfig.build.json` (emits only the type definitions of `src/` to `dist/`; excludes stories and tests)
- [x] T003 [P] Create the ESLint and Prettier configuration: `eslint.config.js` (typescript-eslint, react-hooks), `.prettierrc.json`, `.prettierignore`
- [x] T004 [P] Create the Vite library mode and Vitest configuration: `vite.config.ts` (entry `src/index.ts`, ESM, React externalized, jsdom) and `tests/setup.ts`
- [x] T005 Create the entry skeleton `src/index.ts` (nothing is public yet) and the smoke test `tests/package.test.ts` that confirms the build passes
- [x] T006 [P] Align the Dev Container and the checks: `.devcontainer/post-create.sh` (remove the branch on whether `package.json` exists), `.claude/skills/open-pull-request/scripts/gates.sh` (the package category), `.gitignore`
- [x] T007 [P] Write the pnpm conventions (how to add dependencies, `minimumReleaseAge`, the list of scripts) in `AGENTS.md`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Guard the PRs from here on with CI (PR B)

**⚠️ CRITICAL**: Implementation of the user stories starts after this CI has landed

- [x] T008 Create `.github/workflows/package-ci.yml` (`Package / CI`: format:check, lint, typecheck, test)
- [x] T009 Create `scripts/check-size.mjs` (bundles an entry that imports only one public name from the built `dist/index.js`, and checks the compressed size and that the identifiers of other species are not included; fails unless there is one component per species and the generic one) and add `check:size` and `check:package` (publint) to `package.json`
- [x] T010 Create `.github/workflows/package-build.yml` (`Package / Build`: build, check:size, check:package)
- [x] T011 [P] Add `javascript-typescript` to CodeQL in `.github/workflows/repo-ci.yml`, and add npm to `.github/dependabot.yml`
- [x] T012 [P] Add the workflows to the table in `.github/AGENTS.md`

**Checkpoint**: The foundation and CI are in place, and the user stories can begin

---

## Phase 3: User Story 1 - Place a spinner in one line (Priority: P1) 🎯 MVP

**Goal**: A component moves just by being imported and placed, and `loading`, `size` and `speedMultiplier` take effect (PR C)

**Independent Test**: With a component that puts the sample artwork (an egg) in the frame, check showing, hiding, size, speed, attribute passthrough and server rendering.
Checking with a real species is done in the tasks of [002-leopard-gecko](../002-leopard-gecko/spec.md)

### Tests for User Story 1

- [x] T013 [P] [US1] In `tests/frame.test.tsx`, write tests for `loading` (renders nothing when false), `size` (`AnimalSpinnerProps.size` in `data-model.md`), `speedMultiplier` (`AnimalSpinnerProps.speedMultiplier` in `data-model.md`) and the passthrough of `className` / `style` / `data-*`
- [x] T014 [P] [US1] In `tests/ssr.test.tsx`, write tests that `renderToString` does not error and that `hydrateRoot` produces no mismatch warning

### Implementation for User Story 1

- [x] T015 [P] [US1] Write `AnimalSpinnerProps` (the definition in `contracts/public-api.md`) in `src/core/types.ts`
- [x] T016 [P] [US1] In `src/core/normalize.ts`, write `normalizeSize` (the handling of invalid values of `AnimalSpinnerProps.size` in `data-model.md`) and `normalizeSpeed` (the handling of invalid values of `AnimalSpinnerProps.speedMultiplier`)
- [x] T017 [US1] Write `src/core/SpinnerFrame.tsx` (`null` when `loading` is false. Passes the size and `--rs-speed` to `span.animal-loader-spinner`, and puts a `<style>` and the artwork inside `svg[viewBox="0 0 100 100"]`. Uses no hooks. `contracts/public-api.md`, "Rendered DOM")
- [x] T018 [P] [US1] Write the sample artwork `src/stories/fixtures/EggSpinner.tsx` (not public; used by the tests and the "Common props" story)

**Checkpoint**: The frame works on its own and the US1 tests pass

---

## Phase 4: User Story 2 - Choose color or mono (Priority: P2)

**Goal**: `variant`, `color` and `secondaryColor` take effect on the artwork through the palette tokens (PR C)

**Independent Test**: With the sample artwork, check that switching between color and mono and replacing colors are reflected in the CSS custom properties of the outer element

### Tests for User Story 2

- [x] T019 [P] [US2] In `tests/frame.test.tsx`, write tests for `variant` (default `color`; `data-variant`), the mono defaults (ink is `currentColor`, paper is `var(--animal-loader-spinner-paper, Canvas)`) and the replacement by `color` / `secondaryColor` (for each of color and mono; `Palette.primary` and `Palette.secondary` in `data-model.md`)

### Implementation for User Story 2

- [x] T020 [P] [US2] Add `SpinnerVariant` and `Palette` (`Palette` in `data-model.md`) to `src/core/types.ts`
- [x] T021 [US2] In `src/core/palette.ts`, write a function that builds the CSS custom properties (`--rs-<token>`, `--rs-ink`, `--rs-paper`) from a `Palette` and the props (`variant`, `color`, `secondaryColor`), and use it from `src/core/SpinnerFrame.tsx`

**Checkpoint**: US1 and US2 can be checked independently with the sample artwork

---

## Phase 5: User Story 5 - Everyone can tell that it is "waiting" (Priority: P3)

**Goal**: The status and label reach assistive technology, and the motion of the artwork stops under reduced motion (PR C)

**Independent Test**: Check that the label can be read with `getByRole("status")` and that the common CSS has the rules for reduced motion

### Tests for User Story 5

- [x] T022 [P] [US5] In `tests/frame.test.tsx`, write tests for `role="status"`, the label (the default `Loading…` and a specified one; `AnimalSpinnerProps.label` in `data-model.md`) and `aria-hidden` on the SVG
- [x] T023 [P] [US5] In `tests/baseCss.test.ts`, write a test that the common CSS stops the animations of each part of the artwork under `prefers-reduced-motion: reduce` and keeps only the change in brightness

### Implementation for User Story 5

- [x] T024 [P] [US5] Write the CSS common to every species in `src/core/baseCss.ts` (the rules for `prefers-reduced-motion: reduce` and the keyframes for the change in brightness; `research.md` §4)
- [x] T025 [US5] Add `role="status"`, the visually hidden label, the `aria-hidden` SVG and the common CSS to `src/core/SpinnerFrame.tsx`

**Checkpoint**: The frame satisfies US1, US2 and US5 of the spinner core

### Finishing PR C

- [x] T026 Export the types (`AnimalSpinnerProps`, `SpinnerVariant`) from `src/index.ts`
- [x] T027 [P] Add tests for invalid values to `tests/frame.test.tsx` (`size` negative or a unitless string, `speedMultiplier` 0 or less or `NaN`, an unknown `variant` arriving at runtime)
- [x] T028 [P] Add a test to `tests/frame.test.tsx` that placing two of the same component side by side does not mix their props
- [x] T029 Confirm that `pnpm run build`, `pnpm run check:size` and `pnpm run check:package` pass
- [x] T030 Run `.claude/skills/open-pull-request/scripts/gates.sh package` and use the result as the PR's verification report

---

## Phase 6: User Story 4 - Compare in the catalog (Priority: P4)

**Goal**: The props can be operated and tried in Storybook, and anyone can see it at the published URL (PR D, E)

**Independent Test**: Build and open Storybook, and confirm that `variant`, `size`, `speedMultiplier`, `color`, `secondaryColor` and `label` can be changed in the "Common props" story. After a push to `main`, confirm that the published URL is updated

### Implementation for User Story 4 (PR D: catalog and captures)

- [x] T031 [US4] Install Storybook: `.storybook/main.ts` (`@storybook/react-vite`, `src/**/*.stories.tsx`, docs), `.storybook/preview.tsx`, and `storybook` and `build-storybook` in `package.json`
- [x] T032 [P] [US4] Write `src/stories/Showcase.tsx` (lays out one spinner in color and mono × light background and dark background; used by the species stories and the captures)
- [x] T033 [P] [US4] Write the definitions of the controls for the common props in `src/stories/argTypes.ts`
- [x] T034 [US4] In `src/stories/Core.stories.tsx`, write the "Common props" story (every prop can be operated on the sample artwork) and the Showcase story
- [x] T035 [US4] Write `scripts/capture.mjs` (serves `storybook-static/` and records and captures the story's iframe with Playwright; `--story`, `--out`, `--seconds`, `--reduced-motion`), and add `capture` to `package.json` and the Chromium install to `.devcontainer/post-create.sh`
- [x] T036 [US4] Add the Storybook build to `.github/workflows/package-build.yml`, and add `build-storybook` to the package category of `gates.sh`

### Implementation for User Story 4 (PR E: publishing)

- [x] T037 [US4] Create `.github/workflows/storybook-deploy.yml` (`Storybook / Deploy`: builds Storybook on a push to `main` and deploys it to GitHub Pages)
- [x] T038 [US4] Set the repository's Pages source to GitHub Actions (`gh api -X POST repos/Uno-Takashi/animal-loader-spinner/pages -f build_type=workflow`) and write that procedure in `.github/AGENTS.md`
- [x] T039 [US4] After merging, confirm that `Storybook / Deploy` succeeds and that <https://uno-takashi.github.io/animal-loader-spinner/> opens

**Checkpoint**: The catalog is published, and later species PRs add their stories here

---

## Phase 7: User Story 3 - Choose a species (Priority: P3)

**Goal**: The list of species metadata and the generic component that selects a species by name (landed together with the PR of the first species, 002, with a row added each time a species is added)

**Independent Test**: Every provided species appears in `SPECIES`, and `AnimalSpinner` draws that species for each species' `id`

### Tests for User Story 3

- [x] T040 [P] [US3] In `tests/species.test.ts`, write tests that each row of `SPECIES` has every field of `SpeciesInfo` in `data-model.md` (`SpeciesInfo.id`, `SpeciesInfo.nameJa`, `SpeciesInfo.nameEn`, `SpeciesInfo.scientificName`, `SpeciesInfo.behaviorJa`, `SpeciesInfo.behaviorEn`, `SpeciesInfo.spec`), that the `spec` directory really exists under `specs/`, and that no `id` is duplicated
- [x] T041 [P] [US3] In `tests/animalSpinner.test.tsx`, write tests that `AnimalSpinner` can draw every `id` in `SPECIES` (`data-species`), that it renders nothing for an unknown `id`, and that the same props take effect in the same way as on the per-species components (FR-023)

### Implementation for User Story 3

- [x] T042 [US3] Write `SpeciesInfo`, `SpeciesId` and `SPECIES` in `src/registry/all.ts` (`SpeciesInfo` in `data-model.md`; rows are added by the tasks of the per-species specs)
- [x] T043 [US3] In `src/registry/all.ts`, write the generic component that selects the per-species component with `species`
- [x] T044 [US3] Export `AnimalSpinner`, `SPECIES`, `SpeciesId` and `SpeciesInfo` from `src/index.ts`, and write `src/stories/Gallery.stories.tsx` (lays out every species in `SPECIES` in color and mono, with the species descriptions)

**Checkpoint**: Each time a species is added, the list, the generic component and the Gallery grow automatically

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Polish after the 6 species are in place

- [x] T045 [P] In `README.md`, write installation, usage, the props table, the species list, the link to the catalog and the development steps (the species list is regenerated by `scripts/gen-registry.mjs` together with the registry)
- [x] T046 Run the steps of `quickstart.md` end to end and check success criteria SC-001–SC-008 for every provided species
- [x] T047 [P] Add a test to `tests/species.test.ts` that every per-species spec in `specs/` has a species file, registered or not (FR-011)
- [x] T048 [P] Gather the steps for adding a species (spec → plan → tasks → implementation → story → tests → captures → registry) into the `add-species` skill, and point to it from `AGENTS.md`

- [x] T049 Generate the species registry (`src/index.ts`, `src/<group>.ts`, `src/registry/`) from the species files with `scripts/gen-registry.mjs`, and check in `tests/species.test.ts` that it is not stale (the species metadata is held by each species' file as `<SPECIES>_INFO`; the check passes even when there are species files that are not registered yet)

---

## Phase 9: User Story 6 - Choose a morph and a behavior (Priority: P3)

**Goal**: For each species, a morph (the color and pattern of a variety) and a behavior (the kind of motion) can be chosen

**Independent Test**: With the sample artwork (an egg) and the first species (002), switch morphs and behaviors and check the defaults and the handling of unknown names

### Tests for User Story 6

- [x] T050 [P] [US6] In `tests/frame.test.tsx`, write tests for the default morph and behavior (`AnimalSpinnerProps.morph` and `AnimalSpinnerProps.behavior` in `data-model.md`), the SVG classes, the morph's palette diff (`Palette.morphs` in `data-model.md`), mono for a morph that removes the pattern, the precedence of `color`, and the handling of unknown names
- [x] T051 [P] [US6] In `tests/species.test.ts`, write tests that each species has one or more behaviors and morphs with all their fields present (`SpeciesInfo.behaviors`, `SpeciesInfo.morphs` and `BehaviorInfo.cycleSeconds` in `data-model.md`), and in `tests/animalSpinner.test.tsx`, write tests that they can be selected by name from the generic component
- [x] T052 [P] [US6] Change the checks common to every species in `tests/helpers.ts` so that they check against one cycle per behavior (`BehaviorInfo.cycleSeconds`)

### Implementation for User Story 6

- [x] T053 [US6] In `src/core/types.ts`, add the `morph` and `behavior` props, `BehaviorInfo` and `MorphInfo`, and `Palette.morphs`, and replace the behavior description in `SpeciesInfo` with `behaviors` and `morphs`
- [x] T054 [US6] Layer the morph's palette diff in `src/core/palette.ts`, and turn the morph and behavior into `data-morph`, `data-behavior` and SVG classes in `src/core/SpinnerFrame.tsx` (unknown names fall back to the default)
- [x] T055 [US6] In `scripts/gen-registry.mjs`, export the per-species `<Species>Morph` and `<Species>Behavior` types, and make the generic component (`src/core/byName.ts`) accept the names as strings
- [x] T056 [P] [US6] Write `src/stories/Variations.tsx` (lays out all the behaviors and morphs that can be chosen) and the controls and descriptions in `src/stories/speciesDocs.ts` (the list of behaviors and morphs)
- [x] T057 [P] [US6] Add `--args` to `scripts/capture.mjs` (the story's args; captures with a different behavior and morph)
- [x] T058 [US6] Write the rules for morphs and behaviors (only ones that really exist, the first is the default, one cycle per behavior) in the `add-species` skill and `AGENTS.md`

**Checkpoint**: Species from here on are added with one or more behaviors and one or more morphs

---

## Phase 10: User Story 1 - The package works for every consumer (Priority: P1)

**Goal**: The types resolve under `bundler`, `node16` and `nodenext` (FR-030), and the package loads with `import` and with `require` (FR-031). Both must hold before the first version is published, because a published version cannot be replaced

**Independent Test**: Build, pack, install the tarball into a project outside this workspace, and there: type-check a file that uses the props under the three resolution modes with `skipLibCheck: false`, load the package with `import()` and with `require()`, and render a few species on the server (SC-011)

### Tests for User Story 1 (consumers)

- [x] T059 [P] [US1] In `tests/package.test.ts`, change the entry-point test to the `exports` shape in `contracts/public-api.md` (`types`, then `default`; FR-031), and add a test that every relative specifier in every file under `src/` ends in `.js` (FR-030; covers the stories and fixtures, which the declaration build leaves out)
- [x] T060 [US1] Add `@arethetypeswrong/cli` as a devDependency and run `attw --pack . --profile esm-only` after publint in `check:package` (`package.json`), so that `Package / Build` and `gates.sh` run it; confirm that it fails on the package as it was (extensionless specifiers in the declarations)

### Implementation for User Story 1 (consumers)

- [x] T061 [US1] Write every relative specifier under `src/` with its `.js` extension (components, core, stories, fixtures), make `scripts/gen-registry.mjs` emit them in the generated files (and read them back in `--check`), and regenerate them
- [x] T062 [US1] Emit the type definitions with `module` and `moduleResolution` `nodenext` in `tsconfig.build.json`, so that the build fails on a relative specifier without its extension in anything that ships
- [x] T063 [US1] Change `exports["."]` in `package.json` to `{ "types": "./dist/index.d.ts", "default": "./dist/index.js" }`
- [x] T064 [P] [US1] Stop emitting the source map (`build.sourcemap: false` in `vite.config.ts`, with the reason in a comment)
- [x] T065 [P] [US1] Write the `.js` rule for imports in the `add-species` skill (the file template and the rules), and bring the descriptions of `check:package` in `AGENTS.md`, `.github/AGENTS.md`, `.github/workflows/package-build.yml` and `quickstart.md` in line
- [x] T066 [US1] Verify as a consumer (the Independent Test above) and write the steps in `quickstart.md` §6
- [x] T067 [US1] Confirm that every existing check still passes and that the sizes printed by `check:size` have not grown

**Checkpoint**: The package can be published without a consumer on Node-style resolution, or one using `require`, finding it broken

---

## Phase 11: User Stories 1, 2 and 5 - The props do what the documents say

**Goal**: A code review found places where the frame did not do what `data-model.md` and `contracts/public-api.md` say, or where they said nothing: `size` strings in valid CSS units fell back to 64px, an empty `color` or `secondaryColor` removed the ink or paper color in mono only, a consumer's `role` replaced `role="status"` without the contract saying so, and the props type accepted attributes that cannot work

**Independent Test**: Render with the inputs in question and read the outer element: `size="10dvh"` and `size="48PX"` give that size and `size="10foo"` and `size="4lh"` give 64px; mono with `color=""` and `secondaryColor=""` has `--rs-ink: currentColor` and `--rs-paper: var(--animal-loader-spinner-paper, Canvas)`; `role="presentation"` replaces `status` while `data-species` cannot be replaced. The server-rendered markup of every species × variant × morph × behavior with default props is byte-identical to before

### Tests for the props

- [x] T068 [P] [US1] In `tests/frame.test.tsx`, add to the `size` tables the units and spellings in `data-model.md`, "Size strings" (newer units, upper case, functions in upper case → used as written; a number with a suffix that is not a length unit, and `lh` → default)
- [x] T069 [P] [US2] In `tests/frame.test.tsx`, add tests that an empty `color` / `secondaryColor` is treated as not passed, in mono (`--rs-ink`, `--rs-paper`) and in color (the tokens keep the species' colors)
- [x] T070 [P] [US5] In `tests/frame.test.tsx`, add a test that a `role` passed by the consumer replaces `status`, and that the class `animal-loader-spinner` and `data-species` / `data-variant` / `data-morph` / `data-behavior` cannot be overridden (`contracts/public-api.md`, "What may be relied on")
- [x] T071 [P] [US1] In `tests/ssr.test.tsx`, hydrate a shipped species as well as the sample artwork (FR-017 on what is published)
- [x] T072 [P] Remove the assertions that cannot fail for the reason they name: the speed test in `tests/frame.test.tsx` that reads a literal from the sample artwork (FR-005 is checked per species in `tests/helpers.ts`), the second assertion of the reduced-motion test in `tests/baseCss.test.ts`, and the assumption in `tests/animalSpinner.test.tsx` that the first entry of `SPECIES` is the leopard gecko

### Implementation for the props

- [x] T073 [US1] In `src/core/normalize.ts`, make `normalizeSize` accept the CSS length units listed in `data-model.md`, "Size strings" (all of them except `lh`) and the functions in any letter case, keeping an explicit list of units so that a number with any other suffix still gives the default
- [x] T074 [US2] In `src/core/palette.ts`, treat an empty `color` / `secondaryColor` as not passed in mono, as in color
- [x] T075 [US1] In `src/core/types.ts`, leave `dangerouslySetInnerHTML` and `prefix` out of `AnimalSpinnerProps` (`contracts/public-api.md`, "Props"), and give `Palette` an optional second type parameter for the species' morph names so that a palette can have its `morphs` keys checked (type only; the species files adopt it later). Pin both with type tests in `tests/frame.test.tsx`
- [x] T076 Confirm that every check passes, that the server-rendered markup of all species × variant × morph × behavior combinations is unchanged, and how much `check:size` grew

**Checkpoint**: What the contract says about `size`, the colors, `role` and the accepted attributes is what the frame does, and each is pinned by a test

---

## Phase 12: User Story 6 - A palette without a pattern keeps none when `color` is passed (Priority: P3)

**Goal**: A morph that has no pattern (and a default that lacks a marking the other morphs show) stays that way when the consumer passes `color` (FR-028 together with each species' "MUST NOT draw" requirement). The token of the removed pattern points at the primary token instead of repeating its hex (`Palette` in `data-model.md`)

**Independent Test**: Render each such palette with `color="#c0392b"` in a browser: the computed paint of every element of the removed pattern equals the body's. Without `color`, and in mono, the pixels are the same as before

### Tests for User Story 6 (pattern-free palettes)

- [x] T077 [P] [US6] In `tests/frame.test.tsx`, expect the sample artwork's `plain` morph to point the speck token at the shell token, and add the case of `plain` with `color` (the specks stay the shell's color) and with `secondaryColor` (it still replaces the speck token)
- [x] T078 [P] [US6] In the tests of each species that has such a palette (`tests/reptiles/`: leopard gecko, Japanese skink, Japanese rat snake, Chinese softshell turtle, Japanese mamushi, water monitor, tokay gecko), expect the reference to the primary token, and check with `color` passed, in every morph of the species, that the primary token is replaced and that a token that points at it still does. In the other species' tests that say "in every morph", run over every morph as well

### Implementation for User Story 6 (pattern-free palettes)

- [x] T079 [US6] In `src/stories/fixtures/EggSpinner.tsx`, point the speck token of `plain` at the shell token
- [x] T080 [US6] In the species files (`src/reptiles/`), point the token of the removed pattern at the primary token: leopard gecko `blizzard` (spots, tail), Japanese skink `juvenile` (flank band) and `adult-male` (lines), Japanese rat snake `albino` (stripes), Chinese softshell turtle `albino` (blotches), Japanese mamushi `melanistic` (middle of the blotches), water monitor `black-dragon` (spots), tokay gecko `powder-blue` and `leucistic` (spots)
- [x] T081 [P] [US6] Write the rule in the `add-species` skill (how a morph hides a pattern), in `research.md` (section 11) and in the morph tables of the affected species' `plan.md`
- [x] T082 [US6] Verify in a browser (the Independent Test above) and compare the server-rendered markup of all species, variants, morphs and behaviors with the previous build: only the color variant of the palettes in T080 differs

**Checkpoint**: Passing `color` never brings a removed pattern back

## Phase 13: User Story 7 - Install it from npm (Priority: P2)

**Goal**: What would be published is exactly what is meant to ship (FR-032), describes itself on the registry (FR-033, FR-034), follows stated versioning with a changelog (FR-035, FR-036), and is proven to work once installed, on the versions the README names (FR-037, FR-038). The release workflow and the release steps are not part of this phase

**Independent Test**: `pnpm run build && pnpm run check:pack && pnpm run check:consumer`: the first lists the packed files against the allow-list, the second installs the packed archive into three projects in a temporary directory (React 19, the last React 18, the oldest supported versions) and renders, type-checks, loads and bundles there (SC-012–SC-014). `pnpm run test` checks the manifest and the changelog (SC-015)

### Tests for User Story 7

- [x] T083 [P] [US7] In `tests/package.test.ts`, add tests for the manifest (`homepage`, `bugs`, `repository`, `main` equal to the entry's `default`, `publishConfig` exactly `{ "access": "public" }`, `keywords`, the `react` devDependency pinned while the peer range stays `>=18`; FR-033) and for `CHANGELOG.md` (an "Unreleased" section, a link reference for every section, and a dated section with an entry for `package.json`'s version once that is not `0.0.0`; FR-036, SC-015)
- [x] T084 [US7] Write `scripts/pack.mjs` (packs with `pnpm pack` into a temporary directory after refusing a `dist/` that is missing or older than `src/`; reads a tarball's file list and contents) and `scripts/check-pack.mjs` with the script `check:pack` (allow-list, required files, forbidden kinds, the file list with sizes and the packed and unpacked totals, the packed README's links and pictures absolute; FR-032, FR-034, SC-012, SC-014). Confirm that it fails, with a message that names the file, on a missing `dist/`, a stale `dist/`, a source map, a story or a dotfile in `dist/`, a file outside the allow-list and a relative link in the README
- [x] T085 [US7] Establish the oldest `@types/react` and TypeScript the type definitions work with (FR-038), then write `scripts/check-consumer.mjs` with the script `check:consumer` (FR-037, SC-013): pinned versions, the repository's release-age rule, the versions printed, a temporary directory removed unless `--keep`. Confirm that it fails when `exports["."]` goes back to an `import` condition, when a relative specifier in the declarations loses its `.js`, when a README example passes a morph the species does not have, and when another species leaks into the bundle

### Implementation for User Story 7

- [x] T086 [US7] Add `homepage`, `bugs`, `main`, more `keywords` and `publishConfig.access` to `package.json`, and pin the `react` devDependency like `react-dom` (`version` stays `0.0.0` until the release PR)
- [x] T087 [P] [US7] Create `CHANGELOG.md` (Keep a Changelog; "Unreleased" lists what the first release contains) and add the changelog line to `.github/PULL_REQUEST_TEMPLATE.md` and to the `add-species` skill
- [x] T088 [US7] Rewrite the top of `README.md` for the registry's page: badges, a picture captured from the catalog and referenced by an absolute URL (`docs/images/gallery.png`), install commands (npm, pnpm, yarn), requirements (FR-038), usage examples as complete modules that `check:consumer` compiles, every link absolute (the species table through `scripts/gen-registry.mjs`), and one marked sentence saying the package is not on npm yet, which the first release removes
- [x] T089 [P] [US7] Write `docs/publishing.md`: what is published and what is not, the npm rules that matter with their sources and the date they were checked, the owner's one-time steps in order, how to verify a release, the catalog as the second public target
- [x] T090 [US7] Run `check:pack` and `check:consumer` in `.github/workflows/package-build.yml` and in the package section of `gates.sh` (the same list in both), add `README.md`, `LICENSE` and `CHANGELOG.md` to the path filters of the workflows whose checks read them, and add the scripts to the tables in `AGENTS.md` and `.github/AGENTS.md`
- [x] T091 [P] [US7] Point `quickstart.md` §6 at `check:consumer` in place of the steps by hand, and add the pack check to §2
- [x] T092 [US7] Confirm that every check passes, the two new ones and the Storybook build included, and record how long `check:consumer` takes

**Checkpoint**: The repository holds everything a first publish needs except the workflow that publishes

---

## Phase 14: User Story 7 - A version is released (Priority: P2)

**Goal**: Pushing the tag `v<version>` on `main` publishes that version to the registry and creates its GitHub release, after every check has passed on the tagged commit and a maintainer has approved (FR-039–FR-041). A tag that must not be released publishes nothing (SC-017). An agent can carry out a release from a written runbook, asking the owner at the points that cannot be taken back

**Independent Test**: Without publishing: run each step's script of the workflow against the repository's files (a matching and a non-matching tag, a pre-release version, an existing and a missing changelog section, a version the registry has and one it does not, `npm publish --dry-run` on the packed tarball), and lint the workflow (actionlint, yamllint, zizmor: no findings). With publishing: the first release itself (SC-016), which is the owner's to start

### Tests for User Story 7 (release)

- [x] T093 [US7] Write the scripts of the workflow's steps so that each can be run by itself (no `${{ }}` inside `run:`; everything it needs arrives in environment variables), and run each against the cases of the Independent Test above, with the registry queried for real and `npm publish` given `--dry-run`. Record what could not be run without publishing

### Implementation for User Story 7 (release)

- [x] T094 [US7] Write `.github/workflows/package-release.yml` (`Package / Release`, on tags `v*`, `permissions: {}`): the job `build` (`contents: read`; the tag against the manifest's version, the form `X.Y.Z`, the tagged commit on `main`; every check of `Package / CI` and `Package / Build`; `pnpm pack`, `check:pack` and `check:consumer` on that tarball; the tarball uploaded with its checksum)
- [x] T095 [US7] In the same file, the job `publish` (`needs: build`, environment `npm`, `contents: write` and `id-token: write`, nothing installed, no cache): npm new enough for trusted publishing, the downloaded tarball checked (one file, the expected name, the checksum `build` recorded), the release notes cut from `CHANGELOG.md` (stopping when the section is missing or has no entry), `npm publish` unless the registry has the version (and not when it has a newer one), then `gh release create --verify-tag` with the tarball attached unless the release exists
- [x] T096 [P] [US7] Add the workflow to `.github/AGENTS.md` (the table, the `Release` kind, the rules it follows, and the one-time settings: the GitHub environment `npm` with the commands that create it, the npm trusted publisher and when to create it) and to the CI section of `AGENTS.md`
- [x] T097 [US7] Write the skill `.claude/skills/release/SKILL.md`: the rules (what cannot be taken back, where to ask, what is never done), prepare, choose the version, the release pull request, tag and push (the first release by hand, the first release from the workflow, every later one), check the release, what to do when it went wrong, the report. Every command runnable as written, with where it runs (host or Dev Container)
- [x] T098 [P] [US7] Add a "Releasing" section to `AGENTS.md` that points to the skill and to `docs/publishing.md`
- [x] T099 [P] [US7] Bring `docs/publishing.md` in line with the workflow as built (what the run refuses, what a second run does, the sentence that says the workflow is not on `main` yet), and the versioning promise in `contracts/public-api.md` (no pre-release versions)
- [x] T100 [US7] Confirm that the package checks and the repository checks (shellcheck, yamllint, actionlint, zizmor) pass, and write what was tested without publishing, and what only the first releases can show, in `research.md` §13 and `quickstart.md`

**Checkpoint**: The first release can be made: the release pull request, the owner's publish by hand, the tag

---

## Phase 15: User Story 8 - Import by group or by species (Priority: P2)

**Goal**: The package can be imported as a whole, by group and by species (FR-042–FR-046), and nothing in the code assumes that every animal is a reptile. The design is in `research.md` §14

**Independent Test**: Install the packed package into the projects of `check:consumer`, import every species at the three depths, and confirm that each gives the same component, that each type-checks, and that one species' path loads no other species (SC-018)

### Files by group

- [x] T101 [US8] Move each species' files so that the source path is the import path: `src/spinners/<Species>.tsx` → `src/<group>/<species>.tsx`, its stories next to it, and `tests/spinners/<species>.test.tsx` → `tests/<group>/<species>.test.tsx`. Artwork, motion and `dist/index.js`'s public names do not change
- [x] T102 [US8] Name the shared types and the generic component after animals instead of reptiles (`AnimalSpinnerProps`, `AnimalSpinner`, `AnimalSpinnerByNameProps`), and add `group` (`data-model.md`, `SpeciesInfo.group`) to every species' metadata

### Entries

- [x] T103 [US8] In `scripts/gen-registry.mjs`, generate for each group its entry (`src/<group>.ts`: the species, the metadata list and the component that picks one of them by name), and the package's entry from the groups. Stop when a species' `group` is not its folder
- [x] T104 [US8] In `vite.config.ts`, keep one module per source file; in `package.json`, add the entry and the pattern of each group to `exports`; in `tests/package.test.ts`, hold `exports` to the groups that exist
- [x] T105 [US8] Extend the checks to every entry: `check:size` (each species at the three depths), `check:pack` (each module has its type definitions), `check:consumer` (the same component at each depth, types, `require`, and no other species' file loaded)
- [x] T106 [P] [US8] In the catalog, group the species' pages by group of animals, and in `README.md` generate one table per group and document the three depths

---

## Phase 16: User Story 4 - The catalog in two languages, light and dark (Priority: P4)

**Goal**: The catalog is read in English or in Japanese and in a light or a dark appearance, both switched in the toolbar (FR-047, FR-048). The design is in `research.md` §15

**Independent Test**: Open a species' Docs page, the Gallery and a story in each language and appearance, and confirm that the texts are in one language and that frame, page and canvas change together (SC-019)

- [x] T107 [US4] Gather the catalog's texts per language in `src/stories/messages.ts`, typed so that a missing one is an error, and make `src/stories/speciesDocs.ts`, `Gallery.stories.tsx`, `Variations.tsx` and `Showcase.tsx` write in the picked language
- [x] T108 [US4] Add the toolbar's two switches and the appearance of the canvas in `.storybook/preview.tsx`, the Docs page in `.storybook/DocsPage.tsx`, and the frame (theme, sidebar, Controls panel) in `.storybook/manager.tsx`
- [x] T109 [P] [US4] Add `@storybook/addon-a11y` to `.storybook/main.ts`, and `--globals` to `scripts/capture.mjs`
- [x] T110 [P] [US4] Test the texts and the switches in `tests/catalog.test.tsx`

---

## Phase 17: User Story 4 - Six more languages in the catalog (Priority: P4)

**Goal**: The catalog is also read in Simplified Chinese, Korean, Spanish, French, German and Brazilian Portuguese (FR-047)

**Independent Test**: Pick each language in the toolbar and confirm that the sidebar, a Docs page, the Gallery and the controls are in it (SC-019)

- [x] T111 [US4] Split `src/stories/messages.ts` into one file per language in `src/stories/messages/`, and add the six
- [x] T112 [US4] Add `src/stories/speciesTexts.ts` and one file of translations per species in `src/stories/translations/`, listed by `scripts/gen-registry.mjs`; use it in the Docs pages, the Gallery, the variations and the sidebar
- [x] T113 [P] [US4] In `tests/catalog.test.tsx`, hold every language to the same rules

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: After Setup. Guards the PRs from here on with CI
- **US1 (Phase 3) → US2 (Phase 4) → US5 (Phase 5)**: They grow the same component (`SpinnerFrame`), so they land in this order in a single PR (C)
- **US4 (Phase 6)**: After the frame (PR C). Puts the sample artwork in a story
- **US3 (Phase 7)**: Lands together with the implementation of the first species ([002-leopard-gecko](../002-leopard-gecko/spec.md))
- **Polish (Phase 8)**: After the 6 species (002–007) are in place
- **Consumers (Phase 10)**: After every species is registered. Before the first version is published
- **Props (Phase 11)**: Independent of Phase 10. Changes only `src/core/` and the core tests
- **Distribution (Phase 13)**: After Consumers (Phase 10): the consumer check would fail without it. Before the first version is published
- **Release (Phase 14)**: After Distribution (Phase 13): the workflow runs its two checks on the tarball it publishes, and the tests it runs read the changelog
- **Groups (Phase 15)**: After every reptile is registered. Before the first species of another group, and before the first version is published: the paths are part of the public contract
- **Catalog languages (Phases 16 and 17)**: After Groups (Phase 15). Changes nothing that ships

### User Story Dependencies

- **US1 (P1)**: After Foundational. Does not depend on other stories
- **US2 (P2)**: Adds the palette to the US1 frame
- **US5 (P3)**: Adds the label and the common CSS to the US1 frame. Independent of US2
- **US4 (P4)**: Shows the frame from US1, US2 and US5
- **US3 (P3)**: Needs one or more species. Proceeds together with the tasks of the per-species specs

### Within Each User Story

- Write the tests first and confirm that they fail before implementing
- In the order types → functions → components → exports

### Parallel Opportunities

- T002, T003, T004, T006 and T007 in Phase 1 are in different files and can run in parallel
- T015, T016 and T018 in US1, T020 in US2 and T024 in US5 are in different files and can run in parallel
- T032 and T033 in US4 can run in parallel
- The implementations of the per-species specs (002–007) are independent of each other after PR E and can run in parallel

---

## Parallel Example: User Story 1

```bash
# Write the US1 tests first, in parallel:
Task: "Write tests for loading, size, speedMultiplier and attribute passthrough in tests/frame.test.tsx"
Task: "Write tests for renderToString and hydrateRoot in tests/ssr.test.tsx"

# Write the types, the normalization and the sample artwork in parallel:
Task: "Write AnimalSpinnerProps in src/core/types.ts"
Task: "Write normalizeSize and normalizeSpeed in src/core/normalize.ts"
Task: "Write src/stories/fixtures/EggSpinner.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Land the foundation and CI in Phase 1 (PR A) and Phase 2 (PR B)
2. Get the frame working in Phase 3 (US1)
3. **Verify**: The US1 tests pass with the sample artwork
4. Add the first species (002) and verify US1 with the real thing

### Incremental Delivery

1. PR A, B → foundation and CI
2. PR C → the frame (US1, US2, US5)
3. PR D, E → catalog and publishing (US4)
4. The 002 PR → the first species + the species list and the generic component (US3) → the minimal form of the PoC at this point
5. The 003–007 PRs → add species one at a time
6. The last PR → README and polish
