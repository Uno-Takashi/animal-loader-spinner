# AGENTS.md — CI

All workflows live in `workflows/`.

| Workflow               | name                 | What it does                                                                                                                                                                                                                                                                                                              | paths, when                                                                  |
| ---------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `package-ci.yml`       | `Package / CI`       | format:check, lint, typecheck, test (Vitest)                                                                                                                                                                                                                                                                              | every PR, main                                                               |
| `package-build.yml`    | `Package / Build`    | build (ESM and type definitions), check:size (compressed size of one species, tree-shaking), check:package (publint, arethetypeswrong), check:pack (the packed file list and README), check:consumer (the tarball installed into projects with React 18 and 19), Storybook build                                          | `src/**` `scripts/**` `README.md` `LICENSE` `docs/**` + the package's config |
| `package-release.yml`  | `Package / Release`  | Releases a version: every check of `Package / CI` and `Package / Build` on the tagged commit, one tarball packed and checked (`check:pack`, `check:consumer`), then that tarball published to npm (trusted publishing, with provenance) and a GitHub release with the version's section of `CHANGELOG.md` and the tarball | tags `v*` only                                                               |
| `storybook-deploy.yml` | `Storybook / Deploy` | Publishes the catalog (Storybook) to GitHub Pages (<https://uno-takashi.github.io/animal-loader-spinner/>)                                                                                                                                                                                                                | main only (`src/**` `.storybook/**` + the package's config), manual          |
| `repo-ci.yml`          | `Repo / CI`          | actionlint, shellcheck, yamllint, zizmor (workflow security), gitleaks (the whole history reachable from the checked-out commit), CodeQL (`actions`, `javascript-typescript`, `python`)                                                                                                                                   | PRs, main, weekly                                                            |

- `name` is `<Scope> / <Kind>`, and the file name is `<scope>-<kind>.yml`. `CI` is lint, types and tests;
  `Build` is whether the shipped artifact assembles and works; `Deploy` is publishing the catalog;
  `Release` is publishing a version of the package.
- On a PR, a push cancels the run of the previous push. On `main` nothing is cancelled: every push gets
  its own run of `Package / CI` and `Repo / CI`, and of `Package / Build` when its paths match. Only
  `Storybook / Deploy` skips ahead to the latest commit.
- actionlint runs through reviewdog with `fail_level: any`, so any finding fails the job (the default `none`
  counts as success).
- Pin `uses:` to a commit SHA and write the version in a comment
  (`uses: actions/checkout@<40-character SHA>  # v7.0.1`). A tag (`@v7`) can later be moved to a different
  commit. Dependabot bumps the SHA and the comment together. When adding an action, look up the commit that
  the release tag points to with `git ls-remote --tags https://github.com/<owner>/<repo>` (for an annotated
  tag, the `^{}` line is the commit).
- zizmor runs the image at the version in `ZIZMOR_IMAGE` with `docker run`, and fails on even one finding,
  whatever its severity. Findings are fixed as a rule. To change the baseline, write it in the root
  `zizmor.yml`; to suppress a finding in place, write a `# zizmor: ignore[<rule>]` comment. Give the reason
  either way.
- Do not write `${{ }}` inside `run:`. Pass values through `env:` and read them as shell variables.
- gitleaks runs the image at the version in `GITLEAKS_IMAGE` with `docker run`. A value that has been
  confirmed not to be a secret is allowed by adding the value itself to the root `.gitleaks.toml`. If a real
  key is caught, revoke the key before allowing it.
- Jobs that run dependency code (build and test after `pnpm install`) get no write permission
  (`permissions: contents: read`, and checkout with `persist-credentials: false`).
- `check:consumer` is the one check that installs outside the lockfile: React, `react-dom`, `@types/react`
  and TypeScript, at exact versions written in `scripts/check-consumer.mjs`, into projects in a temporary
  directory, without install scripts and under the release-age rule of `pnpm-workspace.yaml`. Dependabot
  does not see those versions.
- `Package / Release` (`package-release.yml`) is the one workflow that can publish. Its rules:
  - **No npm token, anywhere.** npm accepts the publish through trusted publishing: it matches the
    repository, the file name `package-release.yml` and the environment `npm`. Do not rename the file, do
    not move the publish step into another or a reusable workflow, and do not add another trigger: each
    would change what npm sees, and the trusted publisher would have to be deleted and created again.
  - **Two jobs.** `build` runs dependency code and can only read the repository. `publish` has
    `contents: write` and `id-token: write`, runs in the environment `npm`, and installs nothing: no
    `pnpm install`, no `npm install -g` (the npm that comes with Node.js is new enough, and the job checks
    that it is). Neither job uses a dependency cache.
  - **`publish` publishes the file `build` checked.** `build` packs once, runs `check:pack` and
    `check:consumer` on that tarball, and hands it over as an artifact with its SHA-256; `publish` stops
    unless it received exactly that one file.
  - **What it refuses**, before anything is published: a tag that is not `v` + the version in
    `package.json`; a version that is not `X.Y.Z` (no pre-release versions: npm would make one the
    `latest`) or is `0.0.0`; a tagged commit that is not on `main`; a version without a section with an
    entry in `CHANGELOG.md`; a version older than the `latest` on npm.
  - **Running it again is safe.** A version npm already has is not published again (the first version,
    published by hand, or a run repeated after a failure), and a GitHub release that exists is left
    alone. A leftover draft of it stops the run, because a draft is not visible to anybody else.
  - Every `run:` script takes what it needs from environment variables, so it can be run by itself.
    After changing one, run it against the cases that matter to it (a matching and a non-matching tag, a
    version npm has and one it does not, a missing changelog section), with `npm publish` given
    `--dry-run`. A mistake in this file shows only when a tag is pushed, and the run of a tag uses the
    file as it is at that tag, which is never moved.
- Spec Kit's generated files (`.specify/`) are excluded from shellcheck and CodeQL (they are upstream code
  and are not edited by hand).
- CI and Dependabot target the `main` branch.

Locally, `.claude/skills/open-pull-request/scripts/gates.sh repo` runs the same checks (gitleaks and CodeQL
run only in CI).

## One-time repository settings

| What                                                                                                                                                               | Where                                                                                                                                                                                                                                                           | If not set                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Set the Pages source to GitHub Actions                                                                                                                             | Settings → Pages (`gh api -X POST repos/<owner>/<repo>/pages -f build_type=workflow`)                                                                                                                                                                           | The deploy step of `Storybook / Deploy` fails with 404                                                                                                                          |
| Enable Dependabot alerts and Dependabot security updates (the PRs that fix a vulnerable dependency). The weekly version updates need only `dependabot.yml`         | Settings → Advanced Security (`gh api -X PUT repos/<owner>/<repo>/vulnerability-alerts`, then `gh api -X PUT repos/<owner>/<repo>/automated-security-fixes`)                                                                                                    |
| Create the environment `npm`: the owner as required reviewer, deployments from tags `v*` only, "Prevent self-review" off                                           | Settings → Environments, or the commands below. Before the first tag is pushed                                                                                                                                                                                  | GitHub creates an environment with no protection rules the first time a job names it, so the `publish` job of `Package / Release` would run, and publish, with nobody approving |
| Create the npm trusted publisher: user `Uno-Takashi`, repository `animal-loader-spinner`, workflow `package-release.yml`, environment `npm`, `npm publish` allowed | npmjs.com → the package's Settings → Trusted publishing ([`docs/publishing.md`](../docs/publishing.md)). By the owner, right before the tag of the second version: the package must exist first, and a new configuration expires after 2 days without a publish | `npm publish` in `Package / Release` fails (npm reports a missing or mismatched trusted publisher as "404 Not Found" or as an authentication error)                             |

The environment `npm` from the command line (the owner, once, with the owner's `gh` credentials):

```bash
owner_id="$(gh api users/Uno-Takashi --jq .id)"
gh api -X PUT repos/Uno-Takashi/animal-loader-spinner/environments/npm --input - <<JSON
{
  "reviewers": [{ "type": "User", "id": $owner_id }],
  "prevent_self_review": false,
  "deployment_branch_policy": { "protected_branches": false, "custom_branch_policies": true }
}
JSON
gh api -X POST repos/Uno-Takashi/animal-loader-spinner/environments/npm/deployment-branch-policies \
  -f name='v*' -f type=tag
```

To check it (anyone; this is also what the `release` skill runs before a tag):

```bash
gh api repos/Uno-Takashi/animal-loader-spinner/environments/npm \
  --jq '.protection_rules[] | {type, prevent_self_review, reviewers: [.reviewers[]?.reviewer.login]}'
gh api repos/Uno-Takashi/animal-loader-spinner/environments/npm/deployment-branch-policies \
  --jq '.branch_policies[] | {name, type}'
```

Expected: a rule `required_reviewers` with `prevent_self_review: false` and the reviewer `Uno-Takashi`, a
rule `branch_policy`, and one policy `{"name":"v*","type":"tag"}`.

- "Prevent self-review" stays off: the tag is pushed with the owner's credentials, and with it on, the
  person who started the run cannot approve it.
- The reviewer is what stands between a pushed tag and a published version. The tag rule keeps a job that
  runs from a branch out of the environment.
