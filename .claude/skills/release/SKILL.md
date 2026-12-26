---
name: release
description: Use when asked to release animal-loader-spinner or publish a version to npm ("release", "publish a new version", "cut v0.2.0", "tag a release", "リリースして", "npm に公開して", "新しいバージョンを出して", "タグを打って"), when the skill maintenance hands a release over, or when a release stopped partway and has to be finished. Covers whether a release is needed, choosing the version (0.x Semantic Versioning), the release PR (package.json, CHANGELOG, README), the owner's first publish by hand, the npm trusted publisher, the tag that starts Package / Release, checking npm, provenance and the GitHub release, and what to do when a step failed.
---

# Release (animal-loader-spinner)

Publishes the version `<V>` (`0.2.0`; the tag is `v<V>`) from `main`: a release PR, then a tag, then the
workflow `Package / Release` publishes to npm and creates the GitHub release.

| §   | Stage                                                                               | Asks                                                    |
| --- | ----------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 1   | Prepare: is `main` good, is there something to release, which kind of release is it | Dirty tree, open PRs that may belong in it              |
| 2   | Choose the version                                                                  | **The version**                                         |
| 3   | The release PR, merged when green                                                   | —                                                       |
| 4   | Tag and push                                                                        | **The owner's steps** (first two releases), **the tag** |
| 5   | Check what was published                                                            | The npm setting (once)                                  |
| 6   | If something went wrong                                                             | Anything that marks or repairs a published version      |
| 7   | Report and clean up                                                                 | —                                                       |

What npm requires and the owner's one-time steps are in [docs/publishing.md](../../../docs/publishing.md);
what the workflow checks and refuses is in [.github/AGENTS.md](../../../.github/AGENTS.md). Read both first.

## Rules

- **A release cannot be taken back.** A version number can be used once on npm, and the README of a version
  cannot be corrected. Every doubt is settled before the tag.
- **Ask** means `AskUserQuestion`. A subagent cannot ask: it stops there and returns the question to its
  caller as "waiting for the user" (the stage, the question in one sentence, the options with the
  recommended one first, the evidence, and what it does once answered). Decide everything else yourself.
- An answer counts for one question and one version. A yes to the version is not a yes to the tag.
- Never, whatever the reason:
  - run `npm login`, `npm publish`, `npm unpublish` or `npm deprecate`, read `~/.npmrc`, ask for or store an
    npm token, or add one to the repository
  - approve the deployment to the environment `npm`, on the page or through `gh api`: `gh` has the owner's
    credentials here, and that approval is the owner's own check
  - move or delete a pushed tag, or tag a commit that is not on `main`
  - commit to `main` directly, or merge with a check that is red or still running

## Where things run

In the **main checkout**, never in a worktree (`gates.sh` cannot resolve git there inside the container).
`git` and `gh` run on the host, `pnpm`, `npm` and the scripts in the Dev Container; the blocks below say
`# host` or `# container`. From the host, a container block runs through
`devcontainer exec --workspace-folder . bash -lc '<the commands of the block>'`.

Shell variables do not survive between Bash calls: write `<V>` out. Working files go in `.captures/release-pr/`
(ignored by git). `.captures/release/` belongs to the owner's publish by hand, which empties it.

## 1. Prepare

```bash
# host
git rev-parse --git-dir          # must print ".git" (a longer path is a worktree: stop)
git status --porcelain           # prints anything: ask, do not touch it
git fetch --prune --tags origin
git switch main && git pull --ff-only
gh pr list --state open          # a PR that may belong in this release: ask
gh run list --commit "$(git rev-parse HEAD)" --json workflowName,status,conclusion --jq '.[] | [.workflowName, .status, .conclusion] | @tsv'
git tag --list 'v*' | sort -V | tail -n 1      # the last release, <P> (nothing: none yet)
devcontainer up --workspace-folder .
```

```bash
# container
npm view animal-loader-spinner dist-tags.latest              # E404: never published
npm view animal-loader-spinner@latest dist.attestations      # nothing: the latest version was published by hand
```

- `main` is good when no run of its last commit failed or is still running. (`Package / CI`, `Package / Build`
  and `Storybook / Deploy` run only when files they watch changed.) If one failed, that is fixed first, in
  its own PR.
- **What would users get?** The entries under `## [Unreleased]` in `CHANGELOG.md`, compared with
  `git log --oneline <P>..HEAD` and
  `git diff --stat <P> HEAD -- src package.json README.md LICENSE vite.config.ts tsconfig.build.json`.
  A visible change without an entry gets one in the release PR. When nothing users can see changed, say so
  and stop: no release is needed. (`maintenance` may hand over an update that changed only the build: that
  is a patch, and its entry says what changed for users.)
- **Which kind of release is it?** It decides §4.

  | npm has                               | Kind                                                                         |
  | ------------------------------------- | ---------------------------------------------------------------------------- |
  | Nothing (E404)                        | **First release**, 0.1.0: the owner publishes by hand                        |
  | A latest version without attestations | **First release from the workflow**: the owner creates the trusted publisher |
  | A latest version with attestations    | **Every later release**                                                      |

- **Was a release left unfinished?** Go on from where it stopped instead of starting a new one:

  | State                                                                                                          | Go to                             |
  | -------------------------------------------------------------------------------------------------------------- | --------------------------------- |
  | A PR from `chore/release-v<V>` is open                                                                         | §3, step 5                        |
  | `version` in `package.json` on `main` is newer than npm's latest (and not `0.0.0`), and there is no tag `v<V>` | §4                                |
  | The tag `v<V>` exists, and npm or `gh release list` has no `<V>`                                               | §4, step 4 (watch the run), or §6 |

## 2. Choose the version

| Change since the last release                                                                                                       | While `0.x` | From `1.0.0` |
| ----------------------------------------------------------------------------------------------------------------------------------- | ----------- | ------------ |
| Fixes to artwork, motion, accessibility, types or the README; an update of a dependency or tool                                     | patch       | patch        |
| A new species, morph, behavior or prop; a visible change to a species' artwork or motion                                            | minor       | minor        |
| Breaking: a removed or renamed export, prop, species id, morph id or behavior id; a higher minimum React; a changed `exports` shape | minor       | major        |

The largest one decides. A fix that makes a spinner look different to someone who already uses it is a visible
change. Only `X.Y.Z`, higher than npm's latest; no pre-release versions. The first release is `0.1.0`. The
promise behind the table is in `specs/001-spinner-core/contracts/public-api.md` ("Versioning promise").

**Ask** "Release v<V> (<patch / minor / major>)?" with the entries it will contain and why it is that kind. Not
again when `maintenance` already asked for this very version.

## 3. The release PR

1. Branch and version:

   ```bash
   # host
   git switch -c chore/release-v<V>
   ```

   ```bash
   # container
   pnpm version <V> --no-git-tag-version      # changes package.json only
   ```

2. `CHANGELOG.md`: put `## [<V>] - <YYYY-MM-DD>` (today) under an empty `## [Unreleased]`, with the entries
   that were there, grouped as Added, Changed, Deprecated, Removed, Fixed, Security, in words a user of the
   package understands. This section becomes the notes of the GitHub release. At the bottom:

   ```markdown
   [Unreleased]: https://github.com/Uno-Takashi/animal-loader-spinner/compare/v<V>...HEAD
   [<V>]: https://github.com/Uno-Takashi/animal-loader-spinner/releases/tag/v<V>
   ```

   At the first release, also remove the line "What the first release, 0.1.0, will contain."

3. `README.md` is the package's page on npm until the next version. Read it as a visitor: are the number of
   species, the requirements and the size per species still true? At the first release, remove everything from
   `<!-- unpublished:start -->` to `<!-- unpublished:end -->` (`check:pack` fails while it is there).
4. Commit, then every check on the committed state:

   ```bash
   # host
   git add package.json CHANGELOG.md README.md && git commit      # chore(release): v<V>
   ```

   ```bash
   # container
   GATES_LOG_DIR=.captures/release-pr/gates .claude/skills/open-pull-request/scripts/gates.sh
   pnpm run check:pack                        # read the file list: only what is meant to ship
   pnpm run capture --story gallery--all-species --args perPage:999 --out .captures/release-pr --name gallery --no-video --viewport 1280x800
   ```

   No `FAIL`; only gitleaks and CodeQL may be `SKIP`.

5. Open the PR with the skill `open-pull-request`, title `chore(release): v<V>`. The body holds the version's
   changelog section; the image is `gallery.png` (the catalog as this version shows it). Then:

   ```bash
   # host
   gh pr checks <N> --watch      # "no checks reported" right after the push: wait and repeat
   gh pr checks <N>              # every line pass or skipping
   gh pr merge <N> --rebase --delete-branch
   git switch main && git pull --ff-only
   ```

6. Wait for the runs on the merged commit, `Storybook / Deploy` among them (the catalog then shows what the
   version contains). Repeat until every run is `completed` and `success`:

   ```bash
   # host
   gh run list --commit "$(git rev-parse HEAD)" --json workflowName,status,conclusion --jq '.[] | [.workflowName, .status, .conclusion] | @tsv'
   curl -s -o /dev/null -m 20 -w '%{http_code}\n' https://animal-loader-spinner.u-not.app/      # 200
   ```

Merge nothing else until the tag is pushed.

## 4. Tag and push

1. The environment `npm` must exist with the owner as reviewer. GitHub creates a missing one without any
   protection, and the publish would then run with nobody approving it.

   ```bash
   # host
   gh api repos/Uno-Takashi/animal-loader-spinner/environments/npm --jq '.protection_rules[] | {type, prevent_self_review, reviewers: [.reviewers[]?.reviewer.login]}'
   gh api repos/Uno-Takashi/animal-loader-spinner/environments/npm/deployment-branch-policies --jq '.branch_policies[] | {name, type}'
   ```

   Expected: `required_reviewers` with `Uno-Takashi` and `prevent_self_review` false, `branch_policy`, and the
   policy `v*` of type `tag`. Anything else, or `404`: **ask** the owner to set it up, or for permission to run
   the commands in `.github/AGENTS.md` ("One-time repository settings"). Do not go on without it.

2. What the owner does before the tag, by the kind of release (§1):

   - **First release.** **Ask** the owner to publish 0.1.0 by hand, following "The first publish, by hand" in
     `docs/publishing.md` (its steps 1 and 2 come first), and to say when it is done. The trusted publisher is
     not created yet: it would expire unused. Then `npm view animal-loader-spinner@0.1.0 version` must print
     `0.1.0`. A tag pushed before that makes the workflow try to publish, and fail.
   - **First release from the workflow.** **Ask** the owner to create the trusted publisher now, with the
     fields in `docs/publishing.md` ("Trusted publishing"), `npm publish` allowed, and to confirm. It expires
     after 2 days without a publish, so push the tag, and have the run approved, in the same session.
   - **Every later release.** Nothing.

3. **Ask** "Push the tag v<V>? It starts the run that publishes <V> to npm and creates the GitHub release." At
   the first release: "… that creates the GitHub release for the 0.1.0 you published." On yes:

   ```bash
   # host
   git fetch origin && git switch main && git pull --ff-only
   git log -1 --format='%h %s'                    # chore(release): v<V>, nothing on top of it
   node -p 'require("./package.json").version'    # <V>
   git ls-remote --tags origin v<V>               # prints nothing
   git tag -a v<V> -m v<V> && git push origin v<V>
   ```

   When something was merged on top of the release commit, tag the release commit, not the tip
   (`git tag -a v<V> -m v<V> <sha>`): what came later is not in this version's changelog.

4. Watch the run:

   ```bash
   # host
   gh run list --workflow package-release.yml --branch v<V> --limit 1 --json databaseId,status,url
   gh run view <id> --json status,jobs --jq '.status, (.jobs[] | [.name, .status, .conclusion] | @tsv)'
   gh run watch <id> --exit-status >/dev/null      # in the background: it ends when the run does
   ```

   `Check, build and pack` takes a few minutes. The run's status is then `waiting`: give the owner the run's
   URL and ask them to approve the deployment to `npm` there (**Review deployments**). GitHub fails the job
   when nobody approves for 30 days. After the approval, `Publish to npm and GitHub` takes under a minute.

## 5. Check the release

Run the commands of "How to verify a release" in `docs/publishing.md` (`gh` on the host, `npm` in the
container) and record each result:

| Check                                                                 | Expected                                                                                                                                               |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm view`: the version, `dist-tags.latest`                           | `<V>` for both                                                                                                                                         |
| `npm audit signatures` in a new directory                             | Verified signatures. The attestation's URL for `animal-loader-spinner`; nothing for a version published by hand                                        |
| The installed package renders a spinner                               | A number of characters                                                                                                                                 |
| `gh release view`                                                     | Neither draft nor pre-release, one asset `animal-loader-spinner-<V>.tgz`, the changelog section as its notes                                           |
| SHA-1 of that asset against `dist.shasum`                             | Equal. For a version published by hand they may differ: the files were packed apart. Then compare the contents (`tar -xzf` both, `diff -r`) and report |
| <https://www.npmjs.com/package/animal-loader-spinner> and the catalog | They answer; the README reads as it should (npmjs.com may refuse automated requests: ask the owner to look)                                            |

npm can take a few minutes to answer with a new version. Wait and repeat before calling it a failure.

After the **first release from the workflow**, and only when its attestation is there, **ask** the owner to set
Publishing access to "Require two-factor authentication and disallow tokens" (`docs/publishing.md`, step 6).

## 6. If something went wrong

Read the failed step first: `gh run view <id> --log-failed`. Every refusal of the workflow says what it found.
A rerun is `gh run rerun <id> --failed`, needs the owner's approval again, and never publishes twice.

| What happened                                                                  | What to do                                                                                                                                                                                                                          |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A runner, network or registry failure ("npm did not answer")                   | Rerun                                                                                                                                                                                                                               |
| `build` refused the tag, or a check failed on the tagged commit                | Nothing was published. The tag stays. Fix the cause in a PR and release the **next patch version** (§2 on); the changelog section moves to that version, since `<V>` never reached npm                                              |
| The same at the **first release**, where the owner has already published 0.1.0 | A cause that a rerun does not cure leaves 0.1.0 without a GitHub release. **Ask** before creating it by hand from the file npm has (below), then fix the cause in a PR                                                              |
| `npm publish` failed with "404 Not Found" or an authentication error           | The trusted publisher is missing, does not match (user, repository, `package-release.yml`, `npm`: case-sensitive), does not allow `npm publish`, or has expired. The owner deletes and creates it again, then rerun. Never a token  |
| `npm publish` says the version cannot be published over                        | npm had accepted it, but did not show it yet. When `npm view animal-loader-spinner@<V> version` prints it, rerun                                                                                                                    |
| npm has `<V>`, the GitHub release is missing                                   | Rerun: it skips npm and creates the release                                                                                                                                                                                         |
| "is an unpublished draft release"                                              | An upload was cut off. **Ask**, then `gh release delete v<V> --yes` (never with `--cleanup-tag`) and rerun                                                                                                                          |
| "npm has … which is newer"                                                     | The version was chosen too low. Nothing was published: release the version after npm's latest                                                                                                                                       |
| The deployment was rejected                                                    | The owner said no. Ask why before anything else. Nothing was published                                                                                                                                                              |
| **The published version is broken**                                            | Never unpublish. Release the fix as the next patch, first of all. **Ask** the owner whether to run `npm deprecate` (`docs/publishing.md`, "If a version is broken") and whether to add a warning to the notes of the GitHub release |

The GitHub release by hand, only for the case in the table:

```bash
# container
mkdir -p .captures/release-pr/npm && npm pack animal-loader-spinner@<V> --pack-destination .captures/release-pr/npm
awk -v h='## [<V>]' 'index($0, h) == 1 { on = 1; next } on && (/^## / || /^\[[^]]+\]: /) { exit } on' CHANGELOG.md > .captures/release-pr/notes.md
```

```bash
# host
gh release create v<V> .captures/release-pr/npm/animal-loader-spinner-<V>.tgz --verify-tag --title v<V> --notes-file .captures/release-pr/notes.md
```

## 7. Report and clean up

```markdown
## release v<V>

- Version: <P or "none"> → v<V> (<patch / minor / major>: <why>), PR #<n>, tag on <sha>
- npm: animal-loader-spinner@<V>, latest · provenance <verified / none, published by hand>
- GitHub release: <url> · its tarball is npm's file: <yes / no, and the difference>
- Run: <url of Package / Release>, approved by the owner
- Installed from npm: renders <yes / no> · Catalog: <HTTP status>
- For the owner: <settings still to change, or nothing>
- Not checked: <…>
```

When `maintenance` handed the release over, this goes into its report. Then, on the host,
`git branch -D chore/release-v<V>` if it is still there and `rm -rf .captures/release-pr`; the checkout stays on
a clean `main`.
