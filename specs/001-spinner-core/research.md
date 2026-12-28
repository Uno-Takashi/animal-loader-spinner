# Research: Spinner core (PoC)

## 1. Existing standard spinner libraries

What was studied (README and source as of 2026-12-19):

| Library                                                               | How it is imported                                           | Common props                                                                                                                                                                                        | Implementation                                                                                                                  | Assistive technology                                  |
| --------------------------------------------------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| [react-spinners](https://github.com/davidhu2000/react-spinners)       | `import { ClipLoader } from "react-spinners"`. No CSS import | `loading` (default `true`; `null` when false), `color` (default `#000000`), `size` (numbers are px), `speedMultiplier` (default `1`), `cssOverride`, remaining attributes are passed to the element | Inline style on a `span`. Keyframes are added to `document.head` as a `<style>` when the module loads (not added on the server) | `aria-*` and `data-*` can be passed (no default role) |
| [react-loader-spinner](https://github.com/mhnpd/react-loader-spinner) | `import { Oval } from "react-loader-spinner"`. No CSS import | `visible` (default `true`), `height`, `width`, `color`, `secondaryColor` (two-color ones), `ariaLabel`, `wrapperStyle`, `wrapperClass`                                                              | Inline SVG. Animated with SMIL (`<animateTransform>`)                                                                           | `ariaLabel`                                           |

**Decision**: Match the prop names to react-spinners (`loading`, `color`, `size`, `speedMultiplier`; the
remaining attributes are passed to the outer element). The second color is react-loader-spinner's
`secondaryColor`. The props added on our own are `variant` (color / mono), `morph`, `behavior` and `label`.
There is no `cssOverride`; the standard `style` and `className` are accepted instead.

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
`"type": "module"`, `exports` (only `.`, with the conditions `types` and `default`), `"sideEffects": false`
and `peerDependencies: react >=18`. No source map is emitted.

**Rationale**: Storybook (`@storybook/react-vite`) and the tests (Vitest) use Vite, so one tool is enough.
The consumer's bundler can drop unused species from ESM with `sideEffects: false` (FR-019).

**Alternatives considered**: tsdown / tsup — dedicated to libraries with short configuration, but they add a
tool separate from Vite. Also emitting CJS — current bundlers and Node can read ESM, so it is not emitted for
the PoC.

**The entry condition is `default`, not `import`** (FR-031). Node resolves `exports` for `require` with the
conditions `node`, `require`, `module-sync` and `default`, so an entry that only has `import` is not found
(`ERR_PACKAGE_PATH_NOT_EXPORTED`) even where Node can require an ES module. With `default` the one ESM file
answers both `import` and `require`; a runtime that cannot require ES modules still fails, with its own
error. A second, CommonJS build would let those runtimes in, but it doubles what ships and lets one app
load two copies of a species; it stays out.

**Relative specifiers in `src/` are written with the `.js` extension** (`from "../core/types.js"`; FR-030).
`tsc` copies specifiers into the `.d.ts` files as they are written. Under `moduleResolution` `node16` and
`nodenext` an extensionless relative specifier in a declaration does not resolve: with `skipLibCheck:
false` the consumer gets an error per specifier (TS2834), and with `skipLibCheck: true` the errors are
hidden and every public name becomes `any`. `bundler`, Vite, Vitest and Storybook all resolve `./x.js` to
`x.ts` / `x.tsx`, so one spelling works everywhere. Alternative considered: bundling the declarations into
a single `dist/index.d.ts` (no relative specifiers left) — it needs one more tool, and the sources would
still be written in a way Node-style resolution rejects.

**Keeping it that way**: the type definitions are emitted with `module` and `moduleResolution` set to
`nodenext` (`tsconfig.build.json`), so the build itself fails on a relative specifier without its extension
in anything that ships (development type-checking stays on `bundler`, which is what Vite does). Stories and
fixtures are not part of that build; a test over `src/` holds them to the same spelling
(`tests/package.test.ts`), so that there is one rule for the directory. `tests/`, `.storybook/` and
`scripts/` emit no declarations and are left as they are.

**No source map**: the JavaScript is not minified (the consumer's bundler does that), so it is already
readable in a debugger. The map embedded every source file and was about half of the installed size
(535 kB of 1.05 MB) for no gain.

**Verification**: `scripts/check-size.mjs` bundles, with esbuild, an entry that imports only one species from
the built ESM (React is external), and checks that the compressed size is 5 kB or less (SC-005) and that the
identifiers of other species are not included (FR-019). `check:package` checks the package as it would be
published, with two tools: publint (`exports`, the files they point to, the module format) and
arethetypeswrong (`attw --pack . --profile esm-only`: packs the package and resolves its entry and its
types the way TypeScript does under `node16` from an ES module and under `bundler`; the `esm-only` profile
ignores `node10` and `node16` from a CommonJS file, which a package with no CommonJS build does not serve).
publint does not look inside the declarations; arethetypeswrong is what fails on an extensionless specifier
there. Neither tool tells the `import` condition from `default`: `check:package` passes with either one
(arethetypeswrong reports the same result for a CommonJS importer both ways), so the two conditions of the
entry and their order are pinned by `tests/package.test.ts`, and `check:consumer` (§12) runs a real
`require()` of the installed package, which fails with `ERR_PACKAGE_PATH_NOT_EXPORTED` when the condition is
`import`.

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

**Decision**: oxlint for linting and oxfmt for formatting, both with their default settings. The only additions
are oxlint's React plugin, a non-zero exit on warnings, the files to leave out, and the security checks (SAST):
`eslint-plugin-security`, which oxlint runs as a JavaScript plugin, and oxlint's own rules against running or
injecting code that are off by default. Code that ships is held to all of them. For scripts, stories and tests the
rules about names, paths and patterns that come from outside are off, because there they come from the repository
or from whoever runs the script (`overrides` in `.oxlintrc.json`).

**Rationale**: One small dependency each, and neither loads the `typescript` package, so the TypeScript
version is not held back by the linter. The defaults of oxfmt give the same output for the code as the
Prettier settings used before.

**Alternatives considered**: ESLint 10 + typescript-eslint + Prettier 3, used until December 2026.
typescript-eslint did not run on TypeScript 7. Keeping its `strict` and `stylistic` rule sets, or
`eslint-plugin-storybook` through oxlint's JavaScript plugins, was left out in favor of the defaults.
For the security checks: the ports made for oxlint (`oxlint-plugin-security-rules` and others) have few users, and
`eslint-plugin-no-unsanitized` needs ESLint installed. CodeQL (`Repo / CI`) stays: it follows data through the
code, but it runs only on GitHub. oxlint's JavaScript plugins are in alpha, so `tests/security-lint.test.ts` checks
that the rules still find what they are there for.

## 10. CI

**Decision**: Following d-party's naming (`<Scope> / <Kind>`), add `Package / CI` (format, lint, typecheck,
test), `Package / Build` (build, size, publint and arethetypeswrong, the pack check and the consumer check,
Storybook build) and
`Storybook / Deploy` (Pages). Add `javascript-typescript` to CodeQL in `Repo / CI`.

**Rationale**: A requirement of the request (the naming is the same as d-party). The division of roles is
also the same: `CI` is lint, types and tests, and `Build` is whether the shipped artifacts build.

## 11. Selecting morphs and behaviors

**Decision**: The props are `morph` and `behavior`. The frame (`SpinnerFrame`) turns the selected names into
`data-morph` and `data-behavior` on the outer element and into the SVG classes `rs-<abbreviation>-m-<morph>`
and `rs-<abbreviation>-b-<behavior>`.

- A **morph** is expressed as a palette diff (`Palette.morphs`). Only the tokens written are replaced, and a
  morph that removes the pattern points the spot token at the body token (`var(--rs-body)`; `ink` in mono), so
  the pattern stays hidden when the `color` prop replaces the body. When the shape of the pattern itself needs
  to change, the species' CSS shows and hides elements under `rs-<abbreviation>-m-<morph>`.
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

## 12. Distribution on npm

**Decision**: The package is published on the npm registry as `animal-loader-spinner`. Two scripts check the
archive that `pnpm pack` writes, which is the file a release publishes, and both run in `Package / Build`
and in `gates.sh`:

- `check:pack` (`scripts/check-pack.mjs`) reads the archive itself and compares its file list with an
  allow-list (`package.json`, `README.md`, `LICENSE`, `dist/**/*.js`, `dist/**/*.d.ts`), requires the entry
  files, names stories, fixtures, tests, sources, source maps and dotfiles when it finds them, prints every
  file with its size and the packed and unpacked totals, and checks that every link and picture in the packed
  README is an absolute URL (FR-032, FR-034).
- `check:consumer` (`scripts/check-consumer.mjs`) installs the archive into three projects in a temporary
  directory and uses it there the way an app does (FR-037).

Both need `dist/` and refuse one that is missing or older than a file under `src/` (`scripts/pack.mjs`).
They do not build: `check:size` and `check:package` already work on a built `dist/`, the workflow builds
once before them, and a check that silently rebuilt would hide a release made from a stale build instead of
reporting it.

**The consumer projects** (versions are constants at the top of the script):

| Project    | React  | `@types/react` | TypeScript | What it stands for                                    |
| ---------- | ------ | -------------- | ---------- | ----------------------------------------------------- |
| `react-19` | 19.3.1 | 19.3.4         | 7.1.2      | What a new project gets today (`latest` of each)      |
| `react-18` | 18.3.1 | 18.3.33        | 6.0.3      | The last React 18, with the last TypeScript 6         |
| `floor`    | 18.0.0 | 18.2.6         | 5.0.2      | The oldest of each that the package supports (FR-038) |

In each project: `renderToString` of every exported `*Spinner` and of `AnimalSpinner` for every species,
morph and behavior, in color and mono, with `console.error` counted; `tsc` under `bundler`, `node16` and
`nodenext` (strict, `skipLibCheck: false`) on a file that uses every prop and holds `@ts-expect-error` lines
for props that must be rejected, and on every `tsx` block of the packed README; `import()` and `require()`
compared name by name; and an esbuild bundle of one species, which must contain exactly one species CSS
prefix.

**Rationale**:

- _Outside the workspace_: inside it, a project would resolve `animal-loader-spinner` and React through the
  repository's `node_modules` and would not go through `exports` in the packed manifest. Each project has
  its own `pnpm-workspace.yaml`, which makes it a root of its own.
- _The floors_: `@types/react` 18.2.5 fails with 31 errors TS2694 (`React.JSX` does not exist there) and
  18.2.6 passes. TypeScript 5.0 is the first with `moduleResolution: bundler`; under `node16` and `nodenext`
  the definitions also check on 4.7.4, which is not promised because it is not what the gate runs.
  `@types/react` 18.2.6 depends on `@types/scheduler: *`, which today resolves to a version without the
  `scheduler/tracing` module it imports, an error in `@types/react` itself when library types are checked;
  the `floor` project therefore overrides `@types/scheduler` to 0.16.3, the version a lockfile of that time
  holds.
- _Pinned versions, pnpm, and the release-age rule_: the versions are exact, so two runs test the same
  thing, and each project's `pnpm-workspace.yaml` repeats `minimumReleaseAge: 1440`, so a pin (or a
  transitive dependency such as `scheduler` or `csstype`, which float within their ranges) newer than a day
  is refused by pnpm with a message that says so. Dependabot does not see these pins; the maintenance run
  moves them. The script prints a note when a pin of the `react-19` project differs from what the repository
  itself has installed.
- _esbuild from the repository_: the bundle check imports the repository's own esbuild and resolves from the
  consumer project, so no project installs a bundler or runs an install script (`--ignore-scripts`).
- _The README examples are complete modules_: each `tsx` block is written to a file of its own, as it
  stands. A fragment that needed wrapping would be checked in a form the reader never sees.

**How long it takes, and what it needs**: the three projects are installed and checked at the same time.
Measured in the Dev Container, `check:consumer` takes 2 seconds on 32 cores and 4 to 7 seconds on 4 cores
when pnpm's store already holds the packages, and 15 seconds on 4 cores with an empty store (about 20
packages, 118 MB in the store). `check:pack` takes a tenth of a second. The consumer check is the only check
that installs something the lockfile does not name, so it needs the registry on every run that does not
find the packages in the store; it installs without running install scripts.

**What breaking things showed** (28 cases, each restored afterwards): `check:pack` fails on a missing or
stale `dist/`, a source map, a story, a dotfile, a source file, a file outside the allow-list, a relative
link, a link to a file that does not exist, a missing install command, `CHANGELOG.md` added to `files`, and
the "not on npm yet" note at version 0.1.0. `check:consumer` fails when `exports["."]` goes back to
`import` (while `check:package` still passes), when a specifier in the declarations loses its `.js`, when a
README example uses a morph of another species, when another species is kept in the bundle, when the package
prints while it is loaded, when the outer element is not a status, when the README names another TypeScript
floor, when a pinned version is younger than the release-age rule allows, and when the rule is missing.

**The README's picture**: `docs/images/gallery.png`, captured from the built catalog
(`pnpm run capture --story gallery--all-species --args perPage:999 --out docs/images --name gallery --no-video --viewport 1280x800`)
and referenced as `https://raw.githubusercontent.com/Uno-Takashi/animal-loader-spinner/main/docs/images/gallery.png`.
The registry's page shows the README of the published version and does not hold the repository's files, so
the picture needs a URL that stays valid; a file on `main` does as long as it is not moved. It is one PNG of
about 200 kB, replaced only when the first species of the catalog change.

**Alternatives considered**:

- Building inside the two checks — hides a stale `dist/`, and builds a second time in CI.
- `npm pack --dry-run --json` for the file list (the sibling repository's approach) — it lists what npm
  would pack, and the release publishes what pnpm packed; the two differ (pnpm removes `packageManager` from
  the packed manifest).
- A lockfile for the consumer projects — it would hold the integrity of the tarball, which changes with
  every build.
- Taking the `react-19` versions from the repository's own `node_modules` — it never goes stale, but a major
  update of React there would silently drop React 19 from the check.
- Shipping `CHANGELOG.md` in the package — nothing reads it there; the registry's page links to the
  repository, and the GitHub release carries the section.
- `publishConfig.provenance: true` — provenance is added without it when a version is published from the
  workflow, and with it a publish from a person's computer fails, which is how the first version has to be
  published.
- Hosting the picture on GitHub Pages with the catalog — the same committed file, plus a deploy that has to
  succeed before the URL works.

## 13. Releasing a version

**Decision**: The tag `v<version>` on `main` starts `Package / Release`
(`.github/workflows/package-release.yml`): the job `build` refuses a tag that must not be released, runs every
check on the tagged commit and packs once; the job `publish`, after the approval of the environment `npm`,
publishes that very tarball through npm trusted publishing and creates the GitHub release. The steps around it
(is a release needed, the version, the release pull request, what to ask the owner, verification, failures)
are the skill `release`.

**Rationale**:

- _Two jobs_: `pnpm install`, Vite, Vitest and Storybook run code from the dependencies. A job that may ask
  for the OIDC token must not run them, so the token exists only in a job that installs nothing. The tarball
  goes between the jobs as an artifact, and its SHA-256 as a job output, so that what is published is what
  was checked.
- _No dependency cache_: another run could have written what it holds. It costs a full install per release.
- _The npm that comes with Node.js_: trusted publishing needs 11.5.1, Node.js 26 brings 11.21.3, and
  `npm install -g npm` would run a package that no lockfile names (zizmor reports it).
- _Asking npm before publishing_: a version can exist already, published by hand or by an earlier attempt.
  "npm has no such version" (`E404`) is told apart from "npm did not answer", which stops the run: read as
  "not published" it could publish on a guess, read as "published" it would skip the version silently.
- _No pre-release versions, and nothing lower than npm's latest_: `npm publish` moves the tag `latest` to
  whatever it publishes unless told otherwise. Refusing both is simpler than choosing another dist-tag, and
  nobody has asked for a pre-release.
- _The commit must be on `main`_: a tag can be pushed on any commit, and the checks of a pull request are what
  a commit on `main` has been through.
- _An approval for each release_: the tag is pushed with the owner's credentials, by an agent or by a script
  as easily as by the owner. The environment's reviewer is the one step that a pushed tag does not take.

**What was run without publishing** (63 checks; each `run:` script taken from the workflow file and run the way
Actions runs it, in a clone that holds the changes of the 0.1.0 release pull request; npm was asked for real,
and `npm publish` was given `--dry-run`):

| Step                    | Passes                                                                                                         | Stops, saying why                                                                                                                                                      |
| ----------------------- | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The tag                 | `v0.1.0` at 0.1.0 on `main`; 0.10.0, 1.0.0, 12.34.56                                                           | Another version, no `v`, another package name, 0.0.0, `-rc.1`, `-0`, `+build.1`, `1.2`, `01.2.3`, `1.2.3.4`, a commit that is not on `main`, `origin/main` not fetched |
| The checks and the pack | All of them, in order, at 0.1.0                                                                                | The packed file does not have the tag's version                                                                                                                        |
| npm's version           | 11.5.1, 11.21.3, 12.2.3                                                                                        | 11.5.0, 11.4.2, 10.9.4, 9.9.9                                                                                                                                          |
| The tarball received    | One file, the name and checksum of `build`                                                                     | Another checksum, no checksum, another version, two files, none, a file in a subdirectory                                                                              |
| The release notes       | The only version, one between two others, the oldest                                                           | No section, a prefix of a version, a section with a heading and no entry                                                                                               |
| npm                     | A version it does not have (published, dry run); one it has, with the same or another file (skipped, and said) | A version lower than its latest; a registry that does not answer. `npm publish` was not called in either                                                               |
| The GitHub release      | None yet (created, by a stand-in for `gh`); one that exists (left alone)                                       | A leftover draft                                                                                                                                                       |

**What only a release can show**: that npm accepts the trusted publisher as configured, that the environment
asks for the approval, the attestation, the GitHub release with its attachment, and whether the tarball packed
on the runner is byte for byte the one packed in the Dev Container (two clones there gave the same bytes). The
same arrangement (a `v*` tag, the environment `npm`, no token) published version 0.2.0 of the owner's package
`mirabox-streamdock-plugin-skills` with provenance on 2026-12-25; npm took about three minutes to show it.

**Alternatives considered**:

- Calling `Package / CI` and `Package / Build` from the release workflow (`workflow_call`) — both
  use a cache, and would build a second time apart from the tarball that is published.
- One job — simpler, and the dependencies' code would run next to the OIDC token.
- A workflow started by hand that computes the version, commits and tags — it pushes to `main`, which the
  constitution does not allow.
- `npm stage publish` with the approval on npm — npm's default; it needs 2FA for each release and leaves the
  GitHub release waiting for an approval the workflow cannot see. It stays available
  (`docs/publishing.md`).
- An npm token — it would have to be stored, renewed every 90 days, and npm is removing publishing with
  tokens.

## 14. Import paths by group and species

**Decision**: One package whose `exports` has the whole package (`.`), one entry per group (`./reptiles`) and a
pattern for the species of each group (`./reptiles/*`). The build keeps one JavaScript module per source file
(Vite library mode with `preserveModules`), and the source path is the import path: `src/reptiles/leopard-gecko.tsx`
→ `dist/reptiles/leopard-gecko.js` and `.d.ts` → `animal-loader-spinner/reptiles/leopard-gecko`.

**Rationale**:

- The bundle of an app does not get smaller: tree-shaking already keeps one species per import (FR-019). What the
  paths give is a short list of names per group, and less to load where nothing is tree-shaken (a development
  server, `require`, a server).
- A pattern keeps `package.json` the same when a species is added. It works only when the JavaScript, the type
  definitions and the import path have the same name, so the source files take the species identifier as their
  name (`leopard-gecko.tsx`, not `LeopardGecko.tsx`).
- The species path names the species, not the family: there are four geckos, and more can come.
- One file per module also means that the shared frame is loaded once, whichever paths an app mixes.

**Alternatives considered**:

- **A package per group** (`@…/reptiles`). It would save disk space only (the JavaScript of 30 species is about
  330 kB unpacked) and cost an npm organization, a first publish by hand and a trusted publisher for every group,
  and versions of the shared frame that have to match. The paths here can later re-export such packages, so the
  decision can be taken when size becomes a problem.
- **Listing every species in `exports`**: two more lines per species. What the pattern lacks is TypeScript 5.0: an app
  that imports a species' path and emits declarations (`declaration: true`) of a wrapped or lazy spinner gets
  TS2742 there, because that version does not search patterns for a name. TypeScript 6.0 and 7.1 do, given that
  the species' path exports `AnimalSpinnerProps`, which it does. The README states the limit.
- **A single pattern for everything** (`./*`): it would make the internal files importable (FR-046).
- **The plain class of an animal as the group for every species** (Arachnida, Malacostraca): correct, but not what
  a developer types. The metadata carries the scientific name.

## 15. Languages and appearance of the catalog

**Decision**: Two Storybook globals, `locale` and `scheme`, with a menu each in the toolbar. The texts are typed
objects, one file per language in `src/stories/messages/`; what describes a species is in English and Japanese in its
metadata, and in the six other languages in one file per species, `src/stories/translations/<id>.ts`. The Docs page is our own
component, and the manager file sets the theme and the names in the sidebar.

**Rationale**:

- Globals are part of the URL, so a link carries the language and the appearance, and `scripts/capture.mjs` can
  set them.
- Storybook's own Docs page takes its texts from parameters and from comments in the source, which hold one
  language and are read once. A page of our own reads the globals and is drawn again when they change.
- The frame around the stories is another document, with a React of its own. `src/stories/scheme.ts` and
  `messages.ts` therefore do not import React, and both sides use them.
- The languages besides English and Japanese are Simplified Chinese, Korean, Spanish, French, German and Brazilian
  Portuguese: large communities of developers and of keepers, and all written from left to right, so the layout
  stays as it is.
- The translations of a species are not in its metadata: that ships with the package (`SPECIES`), and six more
  languages would be a weight that only the catalog has a use for. One file per species keeps branches that add
  species in parallel apart, and its type is taken from the metadata, so that a missing behavior or morph is a type
  error. `pnpm run registry` lists the files.
- The common names of the species were chosen from the names that Wikipedia and iNaturalist have in each language,
  the texts were translated from the English and the Japanese ones, and a second pass checked each against both.
- `@storybook/addon-a11y` shows what axe finds for a story. It is Storybook's own and is released with it.

**Alternatives considered**:

- **`storybook-dark-mode`**: its peer range ends at Storybook 10. The fork for Storybook 11
  (`@storybook-community/storybook-dark-mode`) switches the frame, but the canvas and the Docs container still have
  to be connected by hand, which is most of the code here.
- **`@storybook/addon-themes`**: switches a class or an attribute in the canvas, not the frame or the Docs pages.
- **`storybook-i18n` and `storybook-react-i18next`**: the first adds only the menu, which `globalTypes` gives
  without it; the second brings i18next, for about 60 strings without plurals.
- **One story file per language**: the story ids would double, and the sidebar with them.
