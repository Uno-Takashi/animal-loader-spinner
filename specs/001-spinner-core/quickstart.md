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

## 2. Shipped artifacts (FR-019, FR-020, FR-022, FR-030, FR-031, SC-005)

```bash
pnpm run build          # ESM and type definitions in dist/
pnpm run check:size     # Compressed size when only one species is imported (5 kB or less) and tree-shaking
pnpm run check:package  # publint (exports) and arethetypeswrong (the types, as each resolution mode finds them)
```

Expected: `dist/index.js` and `dist/index.d.ts` are produced (no source map), `check:size` prints the size of
each species as a table and succeeds, publint prints "All good!", and arethetypeswrong prints its table
with `node16 (from ESM)` and `bundler` green and exits with 0 (`node10` and `node16 (from CJS)` are shown as
ignored: the package has no CommonJS build).

## 3. Catalog (US4)

```bash
pnpm run storybook        # http://localhost:6006
pnpm run build-storybook  # storybook-static/
```

Expected: in "Gallery", every species is moving in color and in mono. On each species' page, `variant`,
`size`, `speedMultiplier`, `color`, `secondaryColor` and `label` can be operated, and the species description
(Japanese name, scientific name, behavior) can be read.

Published at: <https://uno-takashi.github.io/reptiles-spinner/> (`Storybook / Deploy` updates it on a push to
`main`).

## 4. Checking the appearance, and the images and videos attached to PRs

```bash
pnpm run build-storybook
pnpm run capture --story spinners-leopardgecko--showcase --out /tmp/shots   # webm and png
pnpm run capture --story core-common-props--showcase --out /tmp/shots        # sample artwork (while there are no species)
```

Expected: a video and a still image are produced with the four panels — color and mono × light background
and dark background — side by side. Upload them to the PR artifact "Screenshots".

## 5. Reduced motion (US5, SC-007)

```bash
pnpm run capture --story spinners-leopardgecko--showcase --out /tmp/shots --name reduced --reduced-motion
```

Expected: a video in which each part of the artwork is stopped and only the overall brightness changes
gently.

## 6. Checking as a consumer (US1, SC-001)

Import the built `dist/` from another app and confirm that a spinner can be shown in no more than 3 lines.

```tsx
import { LeopardGeckoSpinner } from "reptiles-spinner";

export const Loading = () => <LeopardGeckoSpinner />;
```
