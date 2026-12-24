# AGENTS.md — CI

All workflows live in `workflows/`.

| Workflow | name | What it does | paths, when |
| --- | --- | --- | --- |
| `package-ci.yml` | `Package / CI` | format:check, lint, typecheck, test (Vitest) | `src/**` `tests/**` `scripts/**` `specs/**` `README.md` `CHANGELOG.md` + the package's config |
| `package-build.yml` | `Package / Build` | build (ESM and type definitions), check:size (compressed size of one species, tree-shaking), check:package (publint, arethetypeswrong), check:pack (the packed file list and README), check:consumer (the tarball installed into projects with React 18 and 19), Storybook build | `src/**` `scripts/**` `README.md` `LICENSE` `docs/**` + the package's config |
| `storybook-deploy.yml` | `Storybook / Deploy` | Publishes the catalog (Storybook) to GitHub Pages (<https://uno-takashi.github.io/reptiles-spinner/>) | main only (`src/**` `.storybook/**` + the package's config), manual |
| `repo-ci.yml` | `Repo / CI` | actionlint, shellcheck, yamllint, zizmor (workflow security), gitleaks (the whole history reachable from the checked-out commit), CodeQL (`actions`, `javascript-typescript`, `python`) | PRs, main, weekly |

- `name` is `<Scope> / <Kind>`, and the file name is `<scope>-<kind>.yml`. `CI` is lint, types and tests;
  `Build` is whether the shipped artifact assembles and works; `Deploy` is publishing.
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
- Spec Kit's generated files (`.specify/`) are excluded from shellcheck and CodeQL (they are upstream code
  and are not edited by hand).
- CI and Dependabot target the `main` branch.

Locally, `.claude/skills/open-pull-request/scripts/gates.sh repo` runs the same checks (gitleaks and CodeQL
run only in CI).

## One-time repository settings

| What | Where | If not set |
| --- | --- | --- |
| Set the Pages source to GitHub Actions | Settings → Pages (`gh api -X POST repos/<owner>/<repo>/pages -f build_type=workflow`) | The deploy step of `Storybook / Deploy` fails with 404 |
