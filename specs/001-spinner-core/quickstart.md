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

## 6. Checking as a consumer (US1, SC-001, SC-011)

Install the packed package into a project of its own, so that it is found the way an app finds it (through
`exports`, from `node_modules`), and confirm that a spinner can be shown in no more than 3 lines.

```tsx
import { LeopardGeckoSpinner } from "reptiles-spinner";

export const Loading = () => <LeopardGeckoSpinner />;
```

The project sits under `.captures/` (ignored by git) with its own `pnpm-workspace.yaml`, which makes it a
root of its own: the repository's `node_modules` and lockfile are not used.

```bash
pnpm run build
W=.captures/consumer && rm -rf "$W" && mkdir -p "$W/app/src"
pnpm pack --pack-destination "$W" && mv "$W"/reptiles-spinner-*.tgz "$W/reptiles-spinner.tgz"
cd "$W/app"
cat >package.json <<'JSON'
{
  "name": "consumer",
  "private": true,
  "type": "module",
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "reptiles-spinner": "file:../reptiles-spinner.tgz"
  },
  "devDependencies": { "@types/react": "^19.0.0", "typescript": "^6.0.3" }
}
JSON
printf 'minimumReleaseAge: 1440\n' >pnpm-workspace.yaml
cat >tsconfig.json <<'JSON'
{
  "compilerOptions": { "strict": true, "skipLibCheck": false, "noEmit": true, "jsx": "react-jsx" },
  "include": ["src"]
}
JSON
cat >src/typed.tsx <<'TSX'
import { LeopardGeckoSpinner, ReptileSpinner, SPECIES, type LeopardGeckoMorph } from "reptiles-spinner";

const morph: LeopardGeckoMorph = "albino";
export const A = () => <LeopardGeckoSpinner size={32} variant="mono" morph={morph} behavior="tongue-flick" />;
export const B = () => SPECIES.map((s) => <ReptileSpinner key={s.id} species={s.id} />);
// @ts-expect-error A morph this species does not have. If the types became `any`, this line is the error.
export const C = () => <LeopardGeckoSpinner morph="piebald" />;
TSX
pnpm install
```

Types (FR-030), under each resolution mode and with the checking of library types on:

```bash
pnpm exec tsc -p . --module esnext --moduleResolution bundler && echo "bundler: ok"
pnpm exec tsc -p . --module node16 --moduleResolution node16 && echo "node16: ok"
pnpm exec tsc -p . --module nodenext --moduleResolution nodenext && echo "nodenext: ok"
```

Loading (FR-031), and server rendering through the installed package:

```bash
node -e 'import("reptiles-spinner").then((m) => console.log("import:", Object.keys(m).length, "names"))'
node -e 'console.log("require:", Object.keys(require("reptiles-spinner")).length, "names")'
node -e '
  const { createElement } = require("react");
  const { renderToString } = require("react-dom/server");
  const { ReptileSpinner, SPECIES } = require("reptiles-spinner");
  for (const { id } of SPECIES.slice(0, 3))
    console.log(id, renderToString(createElement(ReptileSpinner, { species: id })).length, "characters");
'
```

Expected: `bundler: ok`, `node16: ok` and `nodenext: ok` with no error above them; `import` and `require`
print the same number of names (one component per species, `ReptileSpinner` and `SPECIES`); the last command
prints three species ids, each with the length of its markup. Before FR-030 and FR-031 were met, the same
steps gave 65 errors TS2834 from `node_modules/reptiles-spinner/dist/*.d.ts` under `node16` and `nodenext`,
and `ERR_PACKAGE_PATH_NOT_EXPORTED` from `require`.
