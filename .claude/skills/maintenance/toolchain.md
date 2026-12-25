# Runtime and tool versions

Dependabot rewrites one place (or does not look at all). The work here is to **bring the other places that
name the same thing in line**, and to **pick up the versions nothing bumps**.

## 1. Collect

`pins.sh` (every place, a `WARN` per disagreement) and `pins.sh latest` (what upstream has, support dates),
from SKILL.md §1. On the host also `devcontainer outdated --workspace-folder .`.

| Target                   | Where it is written                                                                                                                                                             | Who bumps it                                                                                                                        |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Node line (`26`)         | The `node` feature's `"version"` in `.devcontainer/devcontainer.json`; `node-version` in every workflow that sets up Node; the major of `@types/node`; "Node 26" in `AGENTS.md` | `@types/node`: Dependabot npm. The rest: nobody. Inside the line it floats (CI takes the newest `26.x`, the container on a rebuild) |
| pnpm                     | `packageManager` in `package.json`. The first document of `pnpm-lock.yaml` and `pnpm/action-setup` follow it                                                                    | Nobody, as far as is known. If Dependabot ever opens a PR for it, judge that PR by §3                                               |
| Dev Container base image | `FROM` in `.devcontainer/Dockerfile` (`ubuntuXX.XX`)                                                                                                                            | Nobody (`dependabot.yml` has no `docker` entry)                                                                                     |
| Dev Container features   | `devcontainer.json` (the major) and `devcontainer-lock.json` (the version and digest)                                                                                           | Dependabot devcontainers                                                                                                            |
| Playwright's browser     | Decided by the `playwright` package; installed by `.devcontainer/post-create.sh` into the container                                                                             | The package: Dependabot npm. The browser: nobody (§3)                                                                               |
| Spec Kit                 | The tag in `AGENTS.md`'s `specify init` command; `.specify/init-options.json`; `.specify/integration.json`; `.specify/integrations/*.manifest.json`                             | Nobody                                                                                                                              |
| zizmor                   | `ZIZMOR_IMAGE` in `.github/workflows/repo-ci.yml` (`gates.sh` reads the version from there)                                                                                     | Nobody                                                                                                                              |
| gitleaks                 | `GITLEAKS_IMAGE` in `.github/workflows/repo-ci.yml` (runs in CI only)                                                                                                           | Nobody                                                                                                                              |
| Actions                  | `uses: <owner>/<repo>@<40-character SHA>  # <version>`                                                                                                                          | Dependabot github-actions, the SHA and the comment together                                                                         |
| TypeScript               | `typescript` in `package.json`                                                                                                                                                  | Dependabot npm. It emits the `.d.ts`: expect lines in the fingerprint diff of a new version, and explain them                       |
| The 1-day delay          | `minimumReleaseAge` in `pnpm-workspace.yaml`; `cooldown` of each ecosystem in `.github/dependabot.yml`; `dependabot-cooldown` in `zizmor.yml`                                   | Nobody. The three must agree and are never shortened                                                                                |

**Floating** (the last group of `pins.sh`): `runs-on: ubuntu-latest`, uv, the actionlint and shellcheck
binaries (the features install the latest when the container is built), `gh-pr-artifact`, and yamllint
(`uvx`, unpinned). These change without a PR. When CI or the gates start failing for no visible reason,
look here first, and report the versions seen.

## 2. What to do

| Found                                                                           | Do                                                                                                                                                                     |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A `WARN` (places that name the same thing disagree)                             | A PR that brings them in line. If the difference is deliberate, find the reason and report it                                                                          |
| A Dependabot PR raised one place only (`@types/node` to a new major, a feature) | Add the other places **to that PR** (SKILL.md §2), or defer it until the line moves                                                                                    |
| A newer version inside the same line (Node `26.x`)                              | No PR. CI already uses it; the container gets it on a rebuild                                                                                                          |
| pnpm, Spec Kit, zizmor, gitleaks or the base image is behind                    | A PR (§3)                                                                                                                                                              |
| An action is `behind` and Dependabot has no PR                                  | Leave it: it is inside the cooldown or before the weekly run. `a major behind` with no PR: look for a closed PR or an `ignore`; with no reason found, make the PR (§3) |
| A new line exists (Node, pnpm major, Ubuntu LTS)                                | Raise it if §3's condition holds. If not, report the condition                                                                                                         |
| Support ends in under 6 months (`pins.sh latest` marks it)                      | Raise it. If the condition cannot be met, stop and **ask**                                                                                                             |

## 3. Raising a version

Every one gets the investigation ([investigation.md](investigation.md); for a runtime "where it is used" is
the whole repository, so go through the release notes' removals, deprecations and changed defaults).

- **One PR per target, with every place it is written in that PR.** Afterwards `pins.sh` has no `WARN`.
- **At most one line (major) is raised per maintenance run**, so that a failure can be traced.
- Only versions published at least a day ago (`pins.sh latest` prints pnpm's age; for a GitHub release,
  `gh api repos/<owner>/<repo>/releases/latest -q .published_at`).
- Branch `chore/<target>-<version>`; workflows only: `ci/<target>-<version>` and the commit prefix
  `ci(deps):`. Open the PR by the skill `open-pull-request`.

| Target               | Condition                                                                                                                                                                              | How, and what verifies it                                                                                                                                                                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Node line            | The new even line is LTS (`pins.sh latest`: "a newer LTS line"). Every devDependency's `engines` allows it. Its bundled npm is 11.5.1 or later (`Package / Release` publishes with it) | Every place of §1 plus `@types/node`, in one PR. The PR's CI runs on the new line; the container needs a rebuild (below)                                                                                                                                                                                                     |
| pnpm                 | A major: read the release notes for the keys of `pnpm-workspace.yaml` (`minimumReleaseAge`, `allowBuilds`, `overrides`) and the lockfile format                                        | Change `packageManager`; in the container `pnpm -v` (pnpm switches itself, and already this rewrites the lockfile's first document), then `pnpm install --frozen-lockfile`. `depdiff.sh lock origin/main` then shows only `packageManager` and "pnpm itself". Anything else means the resolution changed: investigate. Gates |
| Base image           | The new tag is an Ubuntu LTS and every feature supports it                                                                                                                             | `devcontainer build` (below); the container needs a rebuild                                                                                                                                                                                                                                                                  |
| Features             | A lock-only change (Dependabot's PR): the PR's CI and `devcontainer build`. A major: read its release notes and change `devcontainer.json` too                                         | `devcontainer upgrade --workspace-folder .` on the host moves the lock                                                                                                                                                                                                                                                       |
| Playwright's browser | Follows the package                                                                                                                                                                    | In the container: `pnpm exec playwright install --with-deps --only-shell chromium`, then one capture. `pins.sh` warns while the browser the package wants is missing                                                                                                                                                         |
| Spec Kit             | Its own PR (below)                                                                                                                                                                     | Below                                                                                                                                                                                                                                                                                                                        |
| zizmor               | Read the release notes for new audits and changed defaults                                                                                                                             | Change `ZIZMOR_IMAGE`. New findings are fixed; one that is not gets its reason in `zizmor.yml` or a `# zizmor: ignore[<rule>]` comment. `gates.sh` and the PR's CI                                                                                                                                                           |
| gitleaks             | Read the release notes for new or changed default rules                                                                                                                                | Change `GITLEAKS_IMAGE`. The PR's CI scans the whole history: a new hit is checked first, then allowed in `.gitleaks.toml` by its value. A real key: stop and tell the user                                                                                                                                                  |
| An action, by hand   | The inputs used here exist in the new `action.yml`                                                                                                                                     | The commit of the release tag: `git ls-remote --tags https://github.com/<owner>/<repo>` (for an annotated tag the `^{}` line). The SHA and the comment change together; `pins.sh latest` checks that they match                                                                                                              |

**Spec Kit** (run in the container, on a branch of its own):

```bash
uvx --from git+https://github.com/github/spec-kit.git@v<new> \
  specify init --here --integration claude --script sh --non-interactive --force
git status --short
```

Tried on 1.5.0 → 1.5.1: it rewrites files under `.specify/` (`init-options.json`, `integration.json`, the
two manifests, scripts, templates) and `.claude/skills/speckit-*/SKILL.md`, and nothing else. The
constitution (`.specify/memory/constitution.md`), `AGENTS.md`, `CLAUDE.md` and the other skills are not
touched; with an unchanged tag only `installed_at` in `.specify/integrations/claude.manifest.json` moves
(do not commit that alone). So: change the tag in `AGENTS.md` by hand in the same PR, and check that
`pins.sh` agrees. If `git status` shows anything outside those paths, or the constitution, do not commit
it: stop and **ask**. Read the release notes for renamed commands, added or removed `speckit-*` skills (the
table in `AGENTS.md`) and changed templates.

**The Dev Container.** Nothing in CI builds it, and a change takes effect only when the container is
rebuilt. A rebuild replaces the container the user and other sessions are working in: never do it. What can
be checked without it, on the host, from the branch's checkout:

```bash
devcontainer build --workspace-folder . --image-name animal-loader-spinner-maintenance-check   # the Dockerfile and the features
docker image rm animal-loader-spinner-maintenance-check
```

It does not run `post-create.sh`. A session inside the container cannot run it at all: leave that PR open.
Either way list "rebuild the Dev Container" under the follow-ups.

Notes:

- **`Storybook / Deploy` and `Package / Release` do not run on PRs.** After raising an action they use, the
  diff is the only check. `Storybook / Deploy` first runs on the push to `main` after the merge: watch that
  run (SKILL.md §5). `Package / Release` first runs at the next release: say so in the report.
- Deprecation warnings show up in the annotations of a run: `gh run view <id> -R Uno-Takashi/animal-loader-spinner`
  on the latest runs on `main`.

## 4. React

The peer range `react >=18` never changes in maintenance. The devDependencies `react`, `react-dom` and the
`@types` are what the tests and the catalog run on: they move through Dependabot (`pins.sh` prints their
ranges and warns when their majors disagree). That the older majors still work is checked by
`check:consumer`, not by this skill.
