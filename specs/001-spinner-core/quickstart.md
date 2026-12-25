# Quickstart: Run and verify the spinner core

Run the commands inside the Dev Container (`devcontainer exec --workspace-folder . <command>`).

## Prerequisites

```bash
devcontainer up --workspace-folder .
pnpm install --frozen-lockfile
```

## 1. Automated checks (US1, US2, US3, US5)

```bash
pnpm run format:check && pnpm run lint && pnpm run typecheck
pnpm run test
```

Expected: everything passes. `tests/frame.test.tsx` checks the common props
([contracts/public-api.md](./contracts/public-api.md)), `tests/ssr.test.tsx` checks server rendering and
hydration, and `tests/species.test.ts` checks the metadata.

## 2. Shipped artifacts (FR-019, FR-020, FR-022, FR-030 to FR-034, SC-005, SC-012, SC-014)

```bash
pnpm run build          # ESM and type definitions in dist/
pnpm run check:size     # Compressed size when only one species is imported (5 kB or less) and tree-shaking
pnpm run check:package  # publint (exports) and arethetypeswrong (the types, as each resolution mode finds them)
pnpm run check:pack     # The files in the packed tarball, and the packed README as the registry shows it
```

Expected: `dist/` has one `.js` and one `.d.ts` file per source file (no source map), `check:size` prints the size of
each species as a table and succeeds, publint prints "All good!", and arethetypeswrong prints its table
with `node16 (from ESM)` and `bundler` green and exits with 0 (`node10` and `node16 (from CJS)` are shown as
ignored: the package has no CommonJS build). `check:pack` lists `LICENSE`, `README.md`, `package.json`,
the `.js` and `.d.ts` files in `dist/` with their sizes, prints the packed and unpacked totals (about 148 kB
and 622 kB) and ends with "OK: the 83 files are the ones meant to ship, …".

The three checks read `dist/` and do not build. After a change under `src/`, `check:pack` stops with
"dist/ is older than the sources: … Run pnpm run build first."

## 3. Catalog (US4)

```bash
pnpm run storybook        # http://localhost:6006
pnpm run build-storybook  # storybook-static/
```

Expected: in "Gallery", every species is moving in color and in mono. On each species' page, `loading`,
`variant`, `size`, `speedMultiplier`, `color`, `secondaryColor`, `label`, `behavior` and `morph` can be operated, and the species description
(Japanese name, scientific name, behavior) can be read.

Published at: <https://uno-takashi.github.io/animal-loader-spinner/> (`Storybook / Deploy` updates it on a push to
`main`).

## 4. Checking the appearance, and the images and videos attached to PRs

```bash
pnpm run build-storybook
pnpm run capture --story reptiles-leopardgecko--showcase --out /tmp/shots   # webm and png
pnpm run capture --story core-common-props--showcase --out /tmp/shots        # sample artwork that belongs to no species
```

Expected: a video and a still image are produced with the four panels — color and mono × light background
and dark background — side by side. Upload them to the PR artifact "Screenshots".

## 5. Reduced motion (US5, SC-007)

```bash
pnpm run capture --story reptiles-leopardgecko--showcase --out /tmp/shots --name reduced --reduced-motion
```

Expected: a video in which each part of the artwork is stopped and only the overall brightness changes
gently.

## 6. Checking as a consumer (US1, US7, SC-001, SC-011, SC-013, SC-014)

A spinner can be shown in no more than 3 lines (SC-001):

```tsx
import { LeopardGeckoSpinner } from "animal-loader-spinner";

export const Loading = () => <LeopardGeckoSpinner />;
```

Whether that holds for an app that installs the package is checked by one script. It packs the package,
installs the tarball into three projects in a temporary directory (so that the package is found the way an
app finds it: through `exports`, from `node_modules`, with nothing of this repository next to it), and uses
it there.

```bash
pnpm run build
pnpm run check:consumer            # about 2 seconds once pnpm's store holds the packages; needs the network
pnpm run check:consumer --keep     # keeps the projects and prints where they are
pnpm run check:consumer --only floor
```

| Project                                         | React  | `@types/react` | TypeScript |
| ----------------------------------------------- | ------ | -------------- | ---------- |
| `react-19`                                      | 19.3.1 | 19.3.4         | 7.1.2      |
| `react-18`                                      | 18.3.1 | 18.3.33        | 6.0.3      |
| `floor` (the oldest supported versions, FR-038) | 18.0.0 | 18.2.6         | 5.0.2      |

Expected: the versions on the first lines, then for each project `PASS` on every row, and
"OK: 23 checks in 3 projects" at the end:

- `install`: the pinned versions, and what their own dependencies resolved to.
- `server render`: 30 species components and those that pick one by name, 482 renders in color and mono, no warning.
- `types: bundler`, `types: node16`, `types: nodenext` (FR-030): `scripts/consumer/typed.tsx` and the 3 `tsx`
  blocks of the packed README, strict, with `skipLibCheck: false`.
- `import and require` (FR-031): 32 names each way.
- `bundle one species` (FR-019): one species prefix.

And once, under "README.md, as packed": the usage examples were found, and the requirements name React 18,
TypeScript 5.0 and `@types/react` 18.2.6.

A failing row prints the command, the project's directory and the output. Before FR-030 and FR-031 were
met, the rows `types: node16` and `types: nodenext` showed error TS2834 from
`node_modules/animal-loader-spinner/dist/*.d.ts`, and `import and require` showed
`ERR_PACKAGE_PATH_NOT_EXPORTED`.

To try something by hand in one of the projects, keep them (`--keep`), `cd` into the directory that is
printed, and run for example `node node_modules/typescript/bin/tsc -p tsconfig.nodenext.json` or
`node ssr.mjs`.

## 7. A release (US7, FR-039 to FR-041, SC-016, SC-017)

A release is made by following the skill `release` (`.claude/skills/release/SKILL.md`); the owner's part and
the commands that verify a published version are in `docs/publishing.md`. What can be checked without
publishing:

```bash
actionlint && uvx yamllint .                     # the workflow
.claude/skills/open-pull-request/scripts/gates.sh  # the same checks its build job runs, and zizmor
pnpm pack --pack-destination .captures/pack      # the tarball a release would publish
pnpm run check:pack --tarball .captures/pack/animal-loader-spinner-0.0.0.tgz
pnpm run check:consumer --tarball .captures/pack/animal-loader-spinner-0.0.0.tgz
npm publish .captures/pack/animal-loader-spinner-0.0.0.tgz --access public --dry-run   # never without --dry-run
```

Expected: no finding, the two checks end with `OK`, and `npm publish --dry-run` lists the 83 files and says
"(dry-run)". Each `run:` script of `.github/workflows/package-release.yml` takes its input from environment
variables, so it can be copied into a file and run with
`GITHUB_REF_NAME=v0.1.0 PACKAGE=animal-loader-spinner RUNNER_TEMP=<dir> bash -eo pipefail <file>`. For example, the
tag check on this repository before the first release stops with "the tag v0.1.0 is not v + the version in
package.json (0.0.0): expected v0.0.0". The cases that were run this way are in `research.md` §13.
