# animal-loader-spinner Constitution

## Scope

A library of loading spinners for React whose motif is animals: reptiles first, then amphibians, mammals,
insects and any other group. The species are ones that are popular or familiar around the world, Japan included.

- Every species belongs to exactly one **group**, the familiar class of animals it is looked up under
  (`reptiles`, `amphibians`, `mammals`, `insects`, …). The group is also the folder it lives in and a step of
  its import path (MUST).
- A group is opened together with its first species. There is no empty group (MUST NOT).

## Core Principles

### I. Spec-First

Implementation starts from the spec, plan and tasks in `specs/`.

- When adding or changing a feature, write the spec (`spec.md`) first, then go through the plan (`plan.md`)
  and tasks (`tasks.md`) before implementing (MUST).
- Do not build anything that is not in a spec (MUST NOT). If the spec needs to change partway through
  implementation, update the spec in the same PR.
- The spec says what and why; how to build it goes in the plan.
- Write one spec per species (`specs/<number>-<species>/`. MUST). Behavior common to every species goes in
  the spinner core spec and is not repeated in the per-species specs. When adding a species, write its spec
  first.

Rationale: to record the agreement on what to build before the code, and in a form easier to read than code.

### II. Biological Accuracy (NON-NEGOTIABLE)

A spinner's motion and look are based on behavior and morphology actually observed in that species.

- Each spinner builds in at least one behavior characteristic of its species as the signature of its motion
  (MUST).
- The behaviors and morphology that were built in are written in the species metadata (Japanese name,
  scientific name, behavior descriptions) and in the spec, and their basis can be shown (MUST).
- Do not draw traits the species does not have (MUST NOT). Example: do not draw adhesive toe pads (lamellae)
  on a leopard gecko. Do not make a gecko without eyelids blink. Do not give an insect legs on its abdomen.
- Omission and simplification are allowed. However, the result of a simplification must not be the opposite
  of the facts.

Rationale: the value of this library lies in being true to the animals. Motion that borrows only the look feels
wrong, and the more someone knows, the more wrong it feels.

### III. A Standard Spinner (Drop-in)

It is as easy to use as the widely used spinner libraries.

- It works with a named import alone, from the package, from a group or from a single species (MUST). It requires no CSS import, Provider or configuration.
- The only runtime dependency is React (MUST). No other package goes in `dependencies`.
- The common props (toggling display, size, color, speed) match the names and meanings of existing standard
  libraries (MUST).
- Server-side rendering (SSR) raises no error and causes no hydration mismatch (MUST).
- Unused spinners can be dropped from the bundle (tree-shaking. MUST).

Rationale: a spinner is an easily replaced component, and it will not be used if adopting it takes more
effort.

### IV. Color and Mono

Every spinner renders in two ways: color and mono.

- Color is based on the species' natural body colors (MUST).
- Mono defaults to the text color (`currentColor`) and is legible on both light and dark backgrounds (MUST).
- In either rendering, the signature behavior can be recognized by looking (MUST). Motion is not conveyed by
  color alone.

Rationale: color carries the appeal of the species; mono carries the fit with an existing UI.

### V. Accessibility

- Tell assistive technology that loading is in progress (`role="status"` and a label. MUST).
- Respect `prefers-reduced-motion: reduce` and stop large motion (MUST).
- Do not use flashing light or sudden flicker (MUST NOT).

Rationale: a loading indicator exists to convey the same information (that we are waiting) to every user.

### VI. Small, Verifiable Changes

- GitHub Flow. Branch off `main` and merge through a PR. Never commit directly to `main` (MUST).
- Commits follow Conventional Commits (MUST). A PR does one thing only (MUST).
- Attach an image or a video to every PR (MUST). They go in the PR's artifacts, and the key ones are also
  pasted into the body.
- Do not merge a PR whose CI has not passed (MUST NOT).
- A PR that adds or changes behavior also adds or updates tests (MUST).

Rationale: small changes are easy to read and easy to revert. A visual component cannot be judged without
seeing it move.

## Technical Constraints

- The package manager is pnpm. The version is pinned by `packageManager` in `package.json`.
- The language is TypeScript (strict). Type definitions are bundled.
- Supported React is 18 or later.
- Development happens inside the Dev Container. Do not assume tools are installed on the host.
- The README, code comments, documentation and specs are written in English, and so are commit message
  summaries. The catalog (Storybook) is in eight languages, English first, and shows one language at a
  time. Species metadata keeps `nameJa` / `descriptionJa` as data.
- Storybook is published on GitHub Pages so that every spinner's color and mono renderings and the species
  descriptions can be seen.
- A CI workflow's `name` is `<Scope> / <Kind>`, and its file name is `<scope>-<kind>.yml`. `uses:` is pinned
  to a commit SHA.

## Development Workflow and Quality Gates

1. Write the spec with `/speckit-specify` → the plan with `/speckit-plan` → the tasks with `/speckit-tasks`
   → implement with `/speckit-implement`.
2. In the plan's Constitution Check, confirm that nothing violates the principles of this constitution. If
   something does, fix the plan or write the reason under Complexity Tracking.
3. Before opening a PR, run `.claude/skills/open-pull-request/scripts/gates.sh` (the same checks as CI).
4. A PR that adds or changes a spinner attaches videos and stills in color and mono. The species metadata
   and the Storybook stories are added in the same PR.
5. Merge only after CI passes.

## Governance

- This constitution takes precedence over every other document (`AGENTS.md`, skills, README). Where they
  disagree, fix them to match the constitution.
- Amendments are made through a PR. The body states what changes and why, and the impact on existing specs
  and implementation.
- Versions follow semantic versioning. Removing a principle or changing its meaning is MAJOR; adding a
  principle or a section is MINOR; wording fixes are PATCH.
- Every PR is checked for compliance with this constitution (the check in the PR template).
- Day-to-day procedures are written in `AGENTS.md` and `.claude/skills/`.

**Version**: 1.5.0 | **Ratified**: 2026-12-19 | **Last Amended**: 2026-12-26
