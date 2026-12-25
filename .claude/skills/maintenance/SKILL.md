---
name: maintenance
description: Use when asked to maintain animal-loader-spinner ("do maintenance", "take in the dependency updates", "take in the security updates", "update the toolchain", "保守して", "メンテナンスして", "依存を更新して", "セキュリティアップデートを取り込んで"), or when bulk-maintenance hands the repository over. Covers the control run of gates.sh, the inventory, reviewing and merging Dependabot PRs with an investigation per update, pending security updates, the runtime and tool pins (Node, pnpm, Dev Container, Playwright's browser, Spec Kit, zizmor, gitleaks, Actions), the shipped-artifact fingerprint, the pre-release check, and asking before handing over to the release skill.
---

# Maintenance (animal-loader-spinner)

Takes in dependency updates, security fixes and newer runtime and tool versions, and leaves `main` verified.
The order is fixed. **It never publishes**: §6 decides whether a release is warranted, asks, and hands over to
the skill `release`.

| §   | Stage                     | Where the steps are (read on entering the stage)        |
| --- | ------------------------- | ------------------------------------------------------- |
| 0   | Prepare and control run   | —                                                       |
| 1   | Inventory                 | —                                                       |
| 2   | Dependabot PRs            | [investigation.md](investigation.md)                    |
| 3   | Pending security updates  | [security.md](security.md)                              |
| 4   | Runtime and tool versions | [toolchain.md](toolchain.md)                            |
| 5   | Pre-release check         | —                                                       |
| 6   | Release                   | The skill `release` (`.claude/skills/release/SKILL.md`) |
| —   | Report, then Clean up     | —                                                       |

The repository is `Uno-Takashi/animal-loader-spinner`. Always pass it to `gh` with `-R`.

| Script                                              | What it does                                                                                                          |
| --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `.claude/skills/open-pull-request/scripts/gates.sh` | The same checks as CI, as a table (`summary.md`). This skill has no gates script of its own                           |
| `scripts/pins.sh [latest]`                          | Every place a runtime or tool version is written, with a `WARN` per disagreement; `latest` adds what upstream has now |
| `scripts/depdiff.sh lock <base> [<head>]`           | What an update really changes: `package.json`, the packages the lockfile resolves, `pnpm-workspace.yaml`              |
| `scripts/depdiff.sh npm <name> <old> <new>`         | The difference between two published tarballs (publisher, provenance, manifest, files)                                |
| `scripts/fingerprint.sh <dir>`, `diff <a> <b>`      | What ships: sha256 of every file in `dist/`, the `check:size` table, the `package.json` fields a consumer reads       |

`scripts/` is `.claude/skills/maintenance/scripts/`.

## What this repository is

- **One package, and nothing third-party ships.** `dependencies` is empty and React is a peer. What reaches a
  consumer is `dist/` (built from `src/` by Vite and tsc), `package.json`, the README and the license. Every
  other package is a devDependency that either builds `dist/`, builds the catalog, or only checks.
- **Merging to `main` does not publish to npm.** It does redeploy the public catalog: `Storybook / Deploy`
  runs on every push to `main` that touches `src/**`, `.storybook/**`, `package.json`, the lockfile,
  `pnpm-workspace.yaml`, `tsconfig*.json` or its own workflow file.
- **Dependabot** opens version-update PRs weekly for three ecosystems: `github-actions` (one group), `npm`
  (minor and patch in one group, majors one by one), `devcontainers`. Its alerts
  and security updates are **disabled** on GitHub today ([security.md](security.md)). Nothing bumps the rest
  ([toolchain.md](toolchain.md)).
- **`main` has no branch protection.** Nothing but this skill stops a red merge.
- PRs are merged with `gh pr merge <N> -R Uno-Takashi/animal-loader-spinner --rebase --delete-branch` (the history
  is linear).

## Where things run

- **The main checkout only**, never a worktree under `.claude/worktrees/` (inside the container a worktree's
  git does not resolve, so `gates.sh` cannot run there). The worktrees `git worktree list` shows belong to
  other sessions: do not touch them.
- `git` and `gh` run on the host. `pnpm`, `node` and the scripts run **inside the Dev Container**. Never run
  `pnpm` on the host. The code blocks below say `# host` or `# container`.

  | Session                   | How a `# container` command is run                                                                                                                                |
  | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | On the host               | `devcontainer exec --workspace-folder . bash -lc '<the commands of the block>'` (always through `bash -lc`: a `VAR=value` prefix, a pipe or `&&` needs the shell) |
  | Inside the container      | As written (`git` and `gh` work there too, in the main checkout)                                                                                                  |
  | bulk-maintenance subagent | Through the `dexec.sh` the parent names                                                                                                                           |

  `depdiff.sh lock` (git and `jq`) works in either place.

- `<W>` is **`.maintenance/`** at the repository root. Host and container both see it; git, oxlint, oxfmt
  and yamllint ignore it. Shell variables do not survive between Bash calls: a value needed later goes in a
  file there.

## Promises

- **Green CI is not a reason to merge.** Every update gets the investigation in
  [investigation.md](investigation.md) and a written record first.
- **`main` is never left broken.** A fix that an update needs goes in the same PR as the bump. Every merge is
  of a head whose checks were all green a moment before, and is tied to the commit that was investigated.
- **A release is irreversible.** An npm version can never be reused or taken back. This skill does not bump
  the version, tag or publish. §6 asks, then follows the skill `release`.

Never, whatever the reason (there is nothing to ask; report what was needed instead):

- Write `version` in `package.json`, create or move a tag, create a GitHub release, run `npm publish`,
  `npm unpublish` or `npm login`, read `~/.npmrc`, ask for or store an npm token. A release is done by the
  skill `release`, after the ask of §6.
- Push to `main`.
- Edit generated files by hand: `src/species.ts`, `src/spinners/registry.ts`, `src/index.ts` and the species
  table in `README.md` (regenerate with `pnpm run registry`); `.specify/` except the constitution, and
  `.claude/skills/speckit-*` (regenerate with the Spec Kit CLI, [toolchain.md](toolchain.md)).

Never without asking (if one of these looks necessary, say why and **ask**):

- Shorten or remove `minimumReleaseAge` (`pnpm-workspace.yaml`), the Dependabot `cooldown` or zizmor's
  `dependabot-cooldown` (the three say 1 day and must agree). Install a version published less than a day
  ago, or a pre-release.
- Add to `allowBuilds` (install scripts of dependencies stay off; esbuild is the one exception).
- Put anything in `dependencies`, or change the React peer range (`react >=18`). `tests/package.test.ts`
  holds that `dependencies` is empty and React is the only peer; the constitution holds both.
- Change how a spinner looks or moves, or the public API. That needs a spec first (constitution I). If an
  update cannot go in without it, leave the PR open.
- Change a repository setting.
- Rebuild, stop or remove the Dev Container (the user and other sessions work in it).
- Dismiss an alert. Close a Dependabot PR (a deferred PR stays open, with a comment that says why).

Stop and **ask** when:

- §0: tracked files are dirty, the checkout is not on `main`, or the control run has a `FAIL`
- a gate fails and it cannot be told which update caused it
- a supplier looks wrong (the publisher changed, provenance disappeared, an install script appeared, new
  code that reaches the network, the environment or the file system without an explanation)
- the fingerprint differs and no update taken in this run explains the difference
- a high or critical vulnerability has no fixed version, or `pnpm audit --prod` reports anything
- a fix is less than a day old and would need an entry in `minimumReleaseAgeExclude`
- there is an open secret-scanning alert (never print the value)
- `Storybook / Deploy` failed on `main` after a merge, or the catalog does not answer (tell the user at once)
- §6: before any release

**Ask** means `AskUserQuestion`. A bulk-maintenance subagent cannot ask: it stops there and returns the
parent's "waiting for the user" block (the stage as `§<number> <name>`, the question in one sentence, the
options with the recommended one first and why, the evidence as files, PR numbers and figures, and where it
stopped and what it does once answered). Decide everything else yourself and explain the decision in the PR
or in the report.

## Keeping the output short

Do not let long output into the conversation. No step is skipped for this; less is **read**.

- `gates.sh` prints one line per check. Read those. For a `FAIL` it prints the log's path: `grep` or `tail`
  that file.
- PR bodies, release notes and diffs go into a file under `.maintenance/` first, then `grep` or read a range.
- `gh` with `--json <fields>` and `-q`. Diffs with `--stat` first, then only the files the update touches
  where this repository uses them.
- Waiting for CI:
  `gh pr checks <N> -R Uno-Takashi/animal-loader-spinner --watch >/dev/null 2>&1; gh pr checks <N> -R Uno-Takashi/animal-loader-spinner --json bucket -q '[.[].bucket] | group_by(.) | map("\(.[0]) \(length)") | join(" · ")'`
  (only `pass <n>`, possibly with `skipping <n>`, is green).
- The same package in several PRs is investigated once.
- A large diff (a major of Vite, Storybook, TypeScript, oxlint or oxfmt) can be handed to a subagent with
  [investigation.md](investigation.md); take back only its record. An item of the record without the words
  searched for and the scope searched is not evidence: check it yourself.

## 0. Prepare and control run

`gh` needs the scopes `repo` and `workflow` (`gh auth status`).

```bash
# host
git rev-parse --git-dir                          # must print ".git" (a longer path is a worktree: stop)
git status --porcelain --untracked-files=no      # prints anything: stop and ask
git branch --show-current                        # not "main": stop and ask
mkdir -p .maintenance
find .maintenance -mindepth 1 -maxdepth 1 ! -name reports -exec rm -rf {} +    # an earlier run's leftovers
git branch --show-current > .maintenance/orig    # empty (detached): git rev-parse HEAD > .maintenance/orig
git fetch --prune --tags origin
git switch --detach origin/main
git rev-parse HEAD > .maintenance/start-sha && date -u +%Y-%m-%dT%H:%M:%SZ > .maintenance/started
devcontainer up --workspace-folder .             # a session on the host only; does nothing when it is up
```

```bash
# container
GATES_LOG_DIR=.maintenance/control .claude/skills/open-pull-request/scripts/gates.sh    # both sections, under a minute
.claude/skills/maintenance/scripts/fingerprint.sh .maintenance/control
```

This is the control: what a later failure or a changed artifact is compared with.

- A `FAIL` here: take nothing in. Open a PR that fixes it first, or **ask**.
- A PR branch is verified merged into or rebased onto `origin/main` (what matters is the state after the
  merge, and the scripts are on `main`).

## 1. Inventory

```bash
# host
gh pr list -R Uno-Takashi/animal-loader-spinner --state open --json number,author,mergeStateStatus,title \
  -q '.[] | [.number, .author.login, .mergeStateStatus, .title] | @tsv'    # app/dependabot: §2. Others: not yours
git worktree list                                                          # other sessions' work
git tag --list 'v*.*.*' | sort -V | tail -n 1                              # the last release (nothing: never released)
gh run list -R Uno-Takashi/animal-loader-spinner --branch main --limit 30 --json workflowName,status,conclusion,headSha \
  -q 'group_by(.workflowName)[] | .[0] | [.workflowName, .status, .conclusion, .headSha[0:7]] | @tsv'   # the latest run of each workflow
devcontainer outdated --workspace-folder .                                 # Dev Container features (host only)
ls .maintenance/reports 2>/dev/null | tail -n 1                            # the last report: its "Left open" and follow-ups
```

```bash
# container
.claude/skills/maintenance/scripts/pins.sh
.claude/skills/maintenance/scripts/pins.sh latest
pnpm outdated                         # exits 1 when something is outdated; it leaves out versions under a day old
npm view animal-loader-spinner version     # E404: never published
```

With a last release `<tag>`, also list what is waiting to be released: `git log --format='%h %s' <tag>..origin/main`.
Vulnerabilities are collected with "Enumerate" in [security.md](security.md).

Show the user one table and go on without waiting for approval: the PRs to handle, each vulnerability and
what will be done about it (an open PR fixes it / a PR will be made / cannot be fixed), the versions to raise,
and what is unreleased.

## How the gates are used

`gates.sh` is always run with both sections (`repo`, `package`). On top of it:

| What changed                                                                          | Also                                                                                                                      |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| The control (§0), the combined state (§2), the final state (§5)                       | `fingerprint.sh <dir>`                                                                                                    |
| Something that builds `dist/` (Vite, TypeScript, oxfmt)                               | `fingerprint.sh diff` against the control: every line explained by that update                                            |
| Something that builds the catalog (Storybook, `@storybook/*`, Vite, React, react-dom) | One Showcase still before and after (below)                                                                               |
| Playwright                                                                            | Reinstall the browser, then one capture (§2)                                                                              |
| A workflow or an action                                                               | The PR's CI. `Storybook / Deploy` and `Package / Release` do not run on PRs: read the diff ([toolchain.md](toolchain.md)) |
| The Dev Container                                                                     | `devcontainer build` on the host ([toolchain.md](toolchain.md))                                                           |

- A PR is judged by its investigation, by **every check of its CI being green**, and by the gates above.
- `SKIP` does not count as passing. gitleaks and CodeQL are `SKIP` locally: `Repo / CI` on the PR covers them.
- The gates do not look at the screen. A still, with every animation paused at fixed times, does:

  ```bash
  # container, after gates.sh (it builds storybook-static/)
  pnpm run capture --story spinners-leopardgecko--showcase --out .maintenance/control/capture --no-video --at 0,1,2,3
  (cd .maintenance/control/capture && sha256sum ./*-t*.png) > .maintenance/control/capture.sha256
  ```

  Do the same into the other directory and `diff` the two `.sha256` files. Identical hashes are identical
  pixels. Otherwise open both images and look. Only the stills paused by `--at` (`…-t<s>.png`) are compared:
  the still without `-t` is taken while the animation runs and differs from one run to the next.

## 2. Dependabot PRs

### Investigate

For each PR:

```bash
# host
gh pr view <N> -R Uno-Takashi/animal-loader-spinner --json title,headRefName,headRefOid,mergeStateStatus,files \
  -q '.title, .headRefName, .headRefOid, .mergeStateStatus, (.files[] | .path)'
gh pr view <N> -R Uno-Takashi/animal-loader-spinner --json body -q .body > .maintenance/pr-<N>.md
gh pr view <N> -R Uno-Takashi/animal-loader-spinner --json headRefOid -q .headRefOid > .maintenance/pr-<N>.sha
git fetch origin
.claude/skills/maintenance/scripts/depdiff.sh lock "$(git merge-base origin/main origin/<branch>)" origin/<branch>
```

- Every question of [investigation.md](investigation.md), for every line `depdiff.sh` prints. Dependabot's
  body is often only a list of commits: go to the primary sources and read **every version between the
  current one and the target**.
- A red check: the failed job's log is the best lead
  (`gh run view <id> -R Uno-Takashi/animal-loader-spinner --log-failed > .maintenance/run-<id>.log`).
- **The merge is tied to the investigated commit** (`.maintenance/pr-<N>.sha`). When the head changes
  (rebase, recreate, a push), run `depdiff.sh lock` again, confirm that it is what was investigated
  (investigate again when a version moved) and update the file.

### Verify the combined state

CI only sees each PR alone. Build the state with all of them in, and run the gates on it **before merging
anything**.

```bash
# host
git switch -c maint/verify origin/main
git merge --no-edit origin/<branch>         # once per PR that passed the investigation
```

A conflict in `pnpm-lock.yaml`: bring `package.json` to its final form, take the lockfile of `origin/main`
(`git checkout origin/main -- pnpm-lock.yaml`), run `pnpm install` in the container, and commit.

```bash
# container
GATES_LOG_DIR=.maintenance/combined .claude/skills/open-pull-request/scripts/gates.sh
.claude/skills/maintenance/scripts/fingerprint.sh .maintenance/combined
.claude/skills/maintenance/scripts/fingerprint.sh diff .maintenance/control .maintenance/combined
```

```bash
# host
git rev-parse 'HEAD^{tree}' > .maintenance/combined-tree
.claude/skills/maintenance/scripts/depdiff.sh lock origin/main HEAD > .maintenance/combined-lock.txt
```

When it fails, compare with the control, take the PR that causes it out, and run again with the rest.

### Merge

Order: `github-actions` and `devcontainers` first (they touch other files), then the grouped npm PR, then
npm majors, one at a time. There is one lockfile, so one merge often makes the next PR conflict:

1. Every check of the PR is green at the recorded head (the line under "Keeping the output short"). A PR
   that only touches a workflow runs fewer workflows; green means all of those that ran.
2. Merge:

   ```bash
   # host
   gh pr merge <N> -R Uno-Takashi/animal-loader-spinner --rebase --delete-branch --match-head-commit "$(cat .maintenance/pr-<N>.sha)"
   ```

3. A remaining PR that became `DIRTY`: `gh pr comment <M> -R Uno-Takashi/animal-loader-spinner --body "@dependabot rebase"`.
   Wait until `mergeStateStatus` is `CLEAN` again and the new head is green, confirm with `depdiff.sh lock`
   that it resolves what was investigated, update `.maintenance/pr-<M>.sha`, then go on.

Dependabot's own PRs do not need the image and artifacts that `AGENTS.md` asks of PRs. The investigation
record goes in a PR comment (or in the report).

### A PR that cannot go in as it is

Do not close it. Add what it needs **to the same PR**, as a commit of its own on Dependabot's branch (never
rewrite Dependabot's commit), and merge once the checks of the pushed commit are green.

```bash
# host
git switch -c fix/pr-<N> origin/<branch>
git rebase origin/main                               # only when it is behind; a lockfile conflict as above
# the fix, committed separately (pnpm in the container)
git push --force-with-lease origin HEAD:<branch>     # after this Dependabot stops updating the PR
```

| Situation                                                                                           | What to do                                                                                                                                                                            |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The lockfile conflicts                                                                              | `@dependabot rebase`, then `@dependabot recreate`. Not on a PR you pushed to (the commit would be lost): rebase it yourself                                                           |
| An oxfmt bump changes the format (`test` fails in `tests/species.test.ts`, or `format:check` fails) | `pnpm run registry` for the generated files, `pnpm run format` for the rest, as one extra commit. Never edit the generated files by hand                                              |
| Storybook packages disagree                                                                         | `storybook`, `@storybook/addon-docs` and `@storybook/react-vite` move to the same version in the same PR                                                                              |
| An esbuild `0.x` minor outside Vite's peer range (`pins.sh` warns)                                  | Take esbuild out of the PR (below) until a Vite that accepts it is in                                                                                                                 |
| A Playwright bump                                                                                   | Before any capture, in the container: `pnpm exec playwright install --with-deps --only-shell chromium` (`pins.sh` warns while the browser it needs is missing). Then take one capture |
| An update needs a newer Node, pnpm or action                                                        | Bring the versions in line by [toolchain.md](toolchain.md) in the same PR, or defer                                                                                                   |
| One dependency of a grouped PR fails, the rest are fine                                             | Take that one out (below), merge the rest, and report it                                                                                                                              |
| A breaking change makes a check fail                                                                | The migration, as a separate commit. If it would change how a spinner looks or moves, or the public API: defer and **ask**                                                            |
| An upstream bug with no way around                                                                  | Defer: comment what was found and leave the PR open                                                                                                                                   |

Taking one dependency out of a grouped PR, on `fix/pr-<N>`:

```bash
# container; <old> is the version main resolves (depdiff.sh lock shows it as "<old> -> <new>")
pnpm add -D <name>@<old>          # the lockfile goes back to <old>; pnpm writes the exact version into package.json
```

Then put the range of that line in `package.json` back to what `main` has (`git diff origin/main -- package.json`
shows it), run `pnpm install` in the container, and check with `depdiff.sh lock origin/main` that the
dependency is no longer listed. Commit as `chore(deps-dev): keep <name> at <old> (<reason>)`.

When an update changes `dist/` (the fingerprint), add a line under `## [Unreleased]` in `CHANGELOG.md` in the
same PR: consumers get a different build.

## 3. Pending security updates

Follow [security.md](security.md). Start after the merges of §2 (do not fix twice what a Dependabot PR
fixed). **One PR per package, one at a time.**

## 4. Runtime and tool versions

Follow [toolchain.md](toolchain.md): the disagreements and the lag that `pins.sh` showed in §1.

PRs made in §3 and §4 are opened by the skill `open-pull-request` (branch `fix/…`, `chore/…` or `ci/…`, the
gates on the committed state, the body, the artifacts). They are **not** exempt from the image and
artifacts: attach the gates table as the Verification report and, as the image, a Showcase still captured
from that branch. Keep the captures under `.maintenance/`. Merge your own PR when every check is green:
`gh pr merge <N> -R Uno-Takashi/animal-loader-spinner --rebase --delete-branch --match-head-commit "$(git rev-parse HEAD)"`.

## 5. Pre-release check

Run it whether or not a release follows: it is what says `main` is good after this run.

```bash
# host
git fetch origin && git switch --detach origin/main
```

```bash
# container
GATES_LOG_DIR=.maintenance/final .claude/skills/open-pull-request/scripts/gates.sh
.claude/skills/maintenance/scripts/fingerprint.sh .maintenance/final
.claude/skills/maintenance/scripts/fingerprint.sh diff .maintenance/control .maintenance/final
.claude/skills/maintenance/scripts/pins.sh
```

```bash
# host
git rev-parse origin/main > .maintenance/verified-sha
gh run list -R Uno-Takashi/animal-loader-spinner --branch main --limit 30 --json workflowName,status,conclusion,headSha \
  -q 'group_by(.workflowName)[] | .[0] | [.workflowName, .status, .conclusion, .headSha[0:7]] | @tsv'   # the latest run of each workflow
curl -s -o /dev/null -m 20 -w '%{http_code}\n' https://uno-takashi.github.io/animal-loader-spinner/
```

When `git rev-parse 'origin/main^{tree}'` equals `.maintenance/combined-tree` and nothing was merged after
§2, the gates of §2 stand and need not be run again (copy that fingerprint to `.maintenance/final`).

`main` is good when all of these hold:

1. Every gate is `PASS`, and the `SKIP`s are covered by a successful `Repo / CI` on that commit.
2. The latest run of each workflow on `main` is `completed` and `success`, including `Storybook / Deploy`
   (an earlier run of that one that a later push superseded shows as `cancelled`; that is fine), and `Repo / CI` ran on
   the commit in `.maintenance/verified-sha`. The catalog answers `200`.
3. "Enumerate" of [security.md](security.md) again: everything left has a written reason.
4. `pins.sh` has no `WARN` without an explanation.
5. Every line of the fingerprint diff is explained by an update taken in this run. `same` means consumers
   get what they got before. A line nobody can explain: stop and **ask**.

## 6. Release

This skill never publishes. It decides whether a release is warranted, asks, and hands over.

1. **Never published** (§1: no `v*` tag and `npm view` answered `E404`): do not ask. Report
   "not released: never published; the first publish is the owner's (`docs/publishing.md`)".
2. Otherwise a release is warranted when what a consumer installs would change:
   - `fingerprint.sh diff .maintenance/control .maintenance/final` printed differences (an update of this
     run changed the build), or
   - changes that reach consumers were already waiting: `git diff --stat <last tag> origin/main -- src`
     prints something, or `## [Unreleased]` in `CHANGELOG.md` has entries
     (`awk '/^## \[/ { on = ($2 == "[Unreleased]") } on && NF && !/^#/' CHANGELOG.md`).

   Updates that left the fingerprint `same` and nothing waiting: report "not released: nothing a consumer
   installs changed".

3. Warranted: **ask** "Publish v<next>?". Give what would be in it (the `[Unreleased]` entries, the
   fingerprint lines, and separately what was merged before this run and is still unreleased), and the
   version proposed by the rules in `docs/publishing.md` (a patch for fixes and for tool updates that changed
   the build; a minor when a species, morph, behavior or prop was added, artwork or motion changed visibly,
   or, while `0.x`, something broke compatibility).
4. On yes, follow the skill `release` from its start with that version. It does the release PR, the tag and
   every check of what was published. Put its result in the report. On no, report "not released" with the
   answer.

The commit that is released is `.maintenance/verified-sha`. If `main` moved after §5, run §5 again first.

## Report

Write it to `.maintenance/reports/<date>.md` (`date +%F`) and end with it, after Clean up. When called by
bulk-maintenance, put the parent's summary block first (merged PRs, PRs opened and their state,
vulnerabilities left with their severity, the release or why there was none, the `FAIL` and `SKIP` rows of
the final gates, follow-ups for the user). Per update, the record has the form in
[investigation.md](investigation.md).

```markdown
## maintenance <date>

- Security: fixed <packages / none> · left <package, severity, where it lands, why / none> · Dependabot alerts <disabled / n open> · `pnpm audit --prod` <empty>
- Merged PRs: #<n> <title> …
- PRs changed before merging: #<n> — <what was added and why>
- Left open: #<n> <title> — <reason, and what would unblock it>
- Versions: Node · pnpm · TypeScript · Playwright and its browser ·
  Actions · Dev Container features and base image · zizmor · gitleaks · Spec Kit · anything near its end of support
- Behaviour that changed without breaking: <…>
- Shipped artifact: fingerprint against the control <same / the lines, each with the update that explains it> · largest species <n> kB
- Catalog: Storybook / Deploy <run URL, result> · the site answers <200 / …>
- Release: <v<x.y.z> published (run URL) / not released (why)>
- Gates: the control and the final table · `SKIP`: gitleaks, CodeQL (covered by Repo / CI <run URL>)
- Follow-ups for the user: <rebuild the Dev Container · enable Dependabot alerts and security updates · …>
```

## Clean up

```bash
# host
git switch "$(cat .maintenance/orig)"        # it holds a commit id (the checkout was detached): add --detach
git merge --ff-only origin/main              # only when that branch is main
git branch -D maint/verify                   # and every other local branch this run created
```

```bash
# container
pnpm install --frozen-lockfile                                 # node_modules back in line with the checkout
.claude/skills/maintenance/scripts/pins.sh | grep -E 'WARN|warning'    # a browser WARN after a Playwright bump: reinstall it (§2)
```

```bash
# host
find .maintenance -mindepth 1 -maxdepth 1 ! -name reports -exec rm -rf {} +    # keep the reports
git status --porcelain                                                         # prints nothing
```

Leave the Dev Container running (the user develops in it), and leave the other worktrees alone.
