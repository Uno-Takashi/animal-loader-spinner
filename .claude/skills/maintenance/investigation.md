# Investigating an update before it goes in

For a Dependabot PR and for an update this skill makes itself, **one update at a time, before the merge**.
Four questions:

1. What really changes (the resolution, not the PR's title)?
2. Where does this repository use it, and how?
3. What changed in the library (the release notes, and the difference itself)?
4. Is this version an ordinary release from a supplier that can be trusted?

Then set "where it is used" against "what changed", and write down the verdict and its grounds.

## How deep

Nothing third-party ships, so no update reaches a consumer directly. What matters is what a package does
here.

| Class                              | Packages                                                                                                                                                       | Read                                                                      | Weighs most                                             |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------- |
| Builds `dist/`                     | `vite` (with rolldown and oxc, which it brings), `typescript` (emits the `.d.ts`), `oxfmt` (formats the generated registry through `scripts/gen-registry.mjs`) | §1–§5; the diff where options are read and output is written              | `fingerprint.sh diff` against the control               |
| Builds the catalog                 | `storybook`, `@storybook/*`, `react`, `react-dom`, Vite again, and `esbuild` (a dependency of `storybook`; here it also measures in `check:size`)              | §1–§5; the migration guide                                                | `build-storybook` and a Showcase still before and after |
| Only checks                        | `oxlint`, `vitest`, `jsdom`, `@testing-library/react`, `publint`, `@arethetypeswrong/cli`, `playwright` (captures), `@types/*`                                 | §1, §3 (the release notes: new default rules), §4                         | The gates. A new finding is fixed in the same PR        |
| Transitive                         | Whatever `depdiff.sh lock` lists beyond the title                                                                                                              | §1, who brings it (`pnpm why`), the tarball diff, §4                      | —                                                       |
| A security fix                     | Any of the above                                                                                                                                               | As its class, plus: find the fixing commit and see what else came with it | —                                                       |
| An action, a Dev Container feature | `uses:`, `devcontainer.json`                                                                                                                                   | §3 (inputs, defaults, the Node the runner needs), §5                      | The PR's CI; [toolchain.md](toolchain.md)               |

A patch is not skipped: breaking changes come in patches, and a hijacked version comes as a patch.
The React **peer range** (`react >=18`) is not a dependency to update. It never changes here.

## 1. What changes

```bash
# host. For a PR the base is the fork point (with origin/main, main's own progress shows up reversed)
.claude/skills/maintenance/scripts/depdiff.sh lock "$(git merge-base origin/main origin/<branch>)" origin/<branch>
.claude/skills/maintenance/scripts/depdiff.sh lock origin/main        # against the working tree
```

- Every line is to be investigated, including packages the title does not name.
- `[new]` is a dependency that was not installed before: always do §4 for it.
- `[several versions]`: the same package is installed twice. See in §2 who uses which.
- `[major]` and `[0.x minor (may break)]` mark where breaking changes are allowed.
- A difference under "what is asked for" other than devDependencies (`dep/`, `peer/`, `packageManager`,
  `engines`) or under `pnpm-workspace.yaml` does not belong in a dependency update: find out who changed it
  and why. `dep/` and `peer/` must never change.

## 2. Where it is used

```bash
# container
pnpm why <name>             # who brings it in
pnpm why <name> --prod      # must print nothing: nothing third-party ships
```

```bash
# host. Imports first, then configuration, scripts and documents (packages are also named as strings)
grep -rnE "from ['\"]<name>(/[^'\"]*)?['\"]|import\(['\"]<name>" src tests scripts .storybook vite.config.ts
grep -rn "<name>" package.json pnpm-workspace.yaml tsconfig*.json .storybook .github .devcontainer AGENTS.md
```

List **the API that is called**: functions, options, CLI flags, and the defaults relied on (an option that
is not set relies on its default). That list decides what to read in §3.

Places where a break is easy to miss here:

- **`vite.config.ts`**: library mode, `rolldownOptions.external`, `minify: false`. A change in how the bundle
  is written shows only in `dist/`: the fingerprint, `check:size` (one species prefix per bundle, the size
  limit) and `check:package` see it.
- **`scripts/gen-registry.mjs`** formats with oxfmt's API. Different output makes the committed generated
  files stale: `tests/species.test.ts` fails. Regenerate, never edit.
- **`scripts/check-size.mjs`** calls esbuild's `build`. esbuild is also an optional peer of Vite, so it stays
  inside Vite's peer range (`pins.sh`), and a dependency of `storybook` with a range of its own: a version
  outside that one is installed next to Storybook's (`[several versions]` in `depdiff.sh lock`).
- **`scripts/capture.mjs`** uses Playwright and the browser revision that package wants. The gates never
  run it: after a Playwright bump take one capture.
- **`.storybook/main.ts`** (`viteConfigPath`, `@storybook/addon-docs`): a Storybook or Vite update that
  builds but renders nothing is caught only by looking at a still.
- **The spinners** are SVG and CSS inside strings. No test looks at pixels. If the fingerprint is `same`,
  what a consumer renders is the same.

## 3. What changed in the library

Read the release notes of **every version from the current one to the target** (GitHub Releases, else the
`CHANGELOG.md` of the repository, else the migration guide: <https://vite.dev/guide/migration>,
<https://storybook.js.org/docs/releases/migration-guide>). Pick out Breaking, Deprecated, Removed, Changed,
Security and changed defaults. Release notes leave things out, so do not stop there.

```bash
# host
gh api "repos/<owner>/<repo>/compare/<old tag>...<new tag>" \
  -q '"commits: \(.total_commits)", (.files[] | "\(.status)\t+\(.additions) -\(.deletions)\t\(.filename)")'
gh api "repos/<owner>/<repo>/compare/<old tag>...<new tag>" -q '.files[] | select(.filename == "<path>") | .patch'
```

```bash
# container. What is installed is the published tarball, not the repository
.claude/skills/maintenance/scripts/depdiff.sh npm <name> <old> <new>
git diff --no-index --stat .maintenance/depdiff/<name>-<old>..<new>/old/<path> .maintenance/depdiff/<name>-<old>..<new>/new/<path>
```

The script's last line names the two directories (the `/` of a scoped name is written `__`).

Nothing from a tarball is run. Read, starting from the API listed in §2: the implementation of what is
called (signatures, defaults, what is returned and thrown), the type declarations when the JavaScript is
minified, the entry points (`exports`, `type`), the requirements (`engines`, peers), dependencies that were
added, and how configuration is read. For a security fix, find the fixing commit and what else the version
contains. When the diff is too large to read, write down what was read and what was not.

## 4. The supplier

From the "published" and "manifest" parts of `depdiff.sh npm`:

| Look at                       | Decide                                                                                                           |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| When it was published         | Under a day old: wait (`minimumReleaseAge` refuses it anyway; `depdiff.sh` marks it)                             |
| Who published it              | Differs from the old version: confirm the change of maintainer in the repository's history. No explanation: stop |
| Provenance, trusted publisher | From "yes" to "no": stop (a version that used to come from CI was published by hand)                             |
| Install scripts               | Added or changed: read them. pnpm does not run them, and `allowBuilds` gets no new entry                         |
| New dependencies              | The name (a look-alike?), its age, publisher and repository                                                      |
| License                       | Changed: say so in the record                                                                                    |
| Deprecated                    | Do not install a deprecated version                                                                              |

In the diff, ask for a reason whenever this is **new**: a network connection, reading the environment or
credentials, writing files, starting a process, `eval` or generated code, strings packed so they cannot be
read. Without one, do not take the update and tell the user. A tool that builds `dist/` can put anything in
it, so for that class this matters as much as for a runtime dependency.

## 5. Requirements

Set what the update requires (`engines`, peers) against what runs here (`pins.sh` lists it).

- **Node**: the container and CI run the line in `pins.sh`. If `engines.node` of the new version excludes
  it, bring the line up by [toolchain.md](toolchain.md) or defer.
- **Peers**: look for `unmet peer` in the install log of the gates (`grep -n peer .maintenance/<run>/*pnpm_install.log`).
  esbuild against Vite is checked by `pins.sh`.
- **An action**: the inputs used here still exist in the new `action.yml`, and the defaults relied on are
  unchanged. A workflow that does not run on PRs can only be checked by reading.
- **A new React major** in the lockfile: the tests then run on it. The peer range stays, and the consumer
  check (`check:consumer`) still covers the older majors. Report it as a follow-up if that check does not
  cover the new one.

## 6. Does a test go through it

A green gate proves nothing about a path no test takes. `test` renders every species in jsdom and on the
server; `build`, `check:size` and `check:package` exercise the bundler; `build-storybook` builds the catalog
without looking at it; nothing runs `capture.mjs`. Where the update touches a path without a test, run it by
hand (a capture, or the command the script wraps).

## 7. Verdict and record

| Verdict           | Means                                                                         | Next                                           |
| ----------------- | ----------------------------------------------------------------------------- | ---------------------------------------------- |
| Safe              | What changed is not used, or does not affect how it is used, with grounds     | Gates, then merge                              |
| Needs migration   | An API used here changed                                                      | Add the migration to the same PR (SKILL.md §2) |
| Behaviour changes | Nothing breaks, but something visible differs (the build output, the catalog) | Decide, merge, and report it separately        |
| Deferred          | A requirement is not met, the supplier is in doubt, or there is no fix        | Comment on the PR and leave it open            |

Keep this per update (as a PR comment, or in the report):

```
<name> <old> -> <new> (direct / transitive · builds dist / builds the catalog / only checks)
Changes   : the lockfile difference (what moved with it)
Used in   : files, and the API used
Read      : release notes (the range of versions) · diffs compared (files) · what was not read
Matched   : per change, "not applicable (searched <words> in <scope>)" or "applies (what was done)"
Supplier  : published when · by whom · provenance · install scripts · license
Verified  : gates and result · whether a test goes through that path · fingerprint diff
Verdict   : safe / needs migration / behaviour changes / deferred
```

"Not applicable" is a ground only with the words searched for and the scope searched.
