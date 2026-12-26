# Publishing

Where animal-loader-spinner is published, what each place requires, and the steps that only the owner can take.

**Requirements checked on 2026-12-25**, against the documentation linked next to each rule. npm has changed
these rules several times in the last two years (tokens, trusted publishing, staged publishing), so open the
linked pages again before a first publish or before changing how releases are made, and correct this file in
the same pull request.

Nothing here is done by an agent on its own. An agent never runs `npm login` or `npm publish`, never asks
for or stores an npm token, and never reads `~/.npmrc`. It prepares the release pull request and, after
asking, pushes the tag; publishing happens in the workflow or, for the first version, at the owner's hands.
The steps of a release, one by one, are the skill
[`release`](../.claude/skills/release/SKILL.md); this file is what that skill rests on.

## Contents

- [Overview](#overview)
- [What is published and what is not](#what-is-published-and-what-is-not)
- [What cannot be undone](#what-cannot-be-undone)
- [What npm requires](#what-npm-requires)
- [The owner's one-time steps](#the-owners-one-time-steps)
- [How to verify a release](#how-to-verify-a-release)
- [If a version is broken](#if-a-version-is-broken)
- [The catalog on GitHub Pages](#the-catalog-on-github-pages)

## Overview

| Target                                              | What                                                                                                                                                                                                                            | How                                                                                                                                                           | Who acts                                                                                            |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| npm, package `animal-loader-spinner`                | `dist/`, `README.md`, `LICENSE`, `package.json`                                                                                                                                                                                 | First version: by hand. Later versions: the workflow `Package / Release` (`.github/workflows/package-release.yml`) on a `v*` tag, with npm trusted publishing | Owner: the first publish, the trusted publisher, approving each deployment to the environment `npm` |
| GitHub release                                      | The tarball the workflow packed from the tag (the very file it published; for `0.1.0`, a second packing of the same commit, since that version is published by hand), with the version's section of `CHANGELOG.md` as the notes | The same workflow, after npm has the version                                                                                                                  | Nobody after the tag                                                                                |
| Catalog, <https://animal-loader-spinner.u-not.app/> | Storybook with every species                                                                                                                                                                                                    | `Storybook / Deploy` on every push to `main` that touches the package                                                                                         | Nobody                                                                                              |

What `Package / Release` checks, what it refuses and why it has two jobs is in
[`.github/AGENTS.md`](../.github/AGENTS.md). In short: a tag is released only when it is `v` + the version
in `package.json`, the version is `X.Y.Z`, the commit is on `main` and `CHANGELOG.md` has the version's
section; every check runs on the tagged commit before the approval is asked for; and a run can be repeated,
because a version npm already has is not published again.

Versions follow Semantic Versioning; what counts as a patch, a minor and a breaking change is in
[`specs/001-spinner-core/contracts/public-api.md`](../specs/001-spinner-core/contracts/public-api.md)
("Versioning promise"). Every change a user of the package can see is in [`CHANGELOG.md`](../CHANGELOG.md).

## What is published and what is not

The package is what `pnpm pack` writes: the files named by `files` in `package.json` (`dist`), plus the
three files every package carries.

| In the package                                                 | Not in the package                                                            |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `package.json`                                                 | `src/` (sources, stories, sample artwork)                                     |
| `README.md` (it becomes the package's page on npmjs.com)       | `tests/`, `scripts/`, `.storybook/`                                           |
| `LICENSE`                                                      | `specs/`, `docs/`, `CHANGELOG.md`, `AGENTS.md`                                |
| `dist/**/*.js` (ES modules, one per source file, not minified) | `.github/`, `.claude/`, `.specify/`, `.devcontainer/` and every other dotfile |
| `dist/**/*.d.ts` (the type definitions)                        | Source maps                                                                   |

At the time of writing that is 83 files, 148 kB packed and 622 kB unpacked.

Two checks hold this, in `Package / Build` and in `gates.sh`:

- `pnpm run check:pack` reads the tarball, prints every file with its size, and fails on a file outside the
  list above. It also reads the packed README the way the registry will show it: every link and picture
  must be an absolute URL, the install commands must be there, and the "not on npm yet" note must be gone
  once the version is not `0.0.0`.
- `pnpm run check:consumer` installs the tarball into three projects outside the workspace (React 19, the
  last React 18, and the oldest supported React, `@types/react` and TypeScript) and renders, type-checks,
  loads and bundles there.

Both take `--tarball <file>` to check a tarball that is already packed, which is how a release checks the
very file it publishes.

## What cannot be undone

- **A version number is used once.** "Once `package@version` has been used, you can never use it again.
  You must publish a new version even if you unpublished the old one."
  ([npm Unpublish Policy](https://docs.npmjs.com/policies/unpublish)) This is why `0.0.0` is never
  published and why every check runs before the tag, not after.
- **Unpublishing is narrow.** A version can be unpublished within 72 hours of publishing if no other
  package on the registry depends on it. After 72 hours it also needs fewer than 300 downloads in the last
  week and a single owner. If every version is unpublished, the name cannot be published again for 24 hours.
  ([npm Unpublish Policy](https://docs.npmjs.com/policies/unpublish)) This repository does not unpublish;
  see [If a version is broken](#if-a-version-is-broken).
- **The README on npmjs.com belongs to the version.** "The README.md file will only be updated on the
  package page when you publish a new version of your package."
  ([About package README files](https://docs.npmjs.com/about-package-readme-files)) A wrong link or a stale
  sentence stays until the next version.
- **A git tag that has been pushed is not moved or deleted.** The GitHub release and the version on npm
  point at it.

## What npm requires

### The first version is published by a person

npm configures a trusted publisher in the settings of a package, and "the package you're configuring must
already exist on the npm registry" ([npm trust](https://docs.npmjs.com/cli/v12/commands/npm-trust/)). A
package that does not exist yet therefore cannot be published from the workflow. The first version, `0.1.0`,
is published by the owner from a computer, with two-factor authentication. It has no provenance: npm creates
provenance only in a supported CI system, and `npm publish --provenance` fails anywhere else.

(The other way to create a package, `npm stage publish`, puts a public placeholder version `0.0.0-stage`
on the registry before the real one is approved
([Staged publishing](https://docs.npmjs.com/staged-publishing)). That version would stay in the package's
history, so this repository does not use it for the first version.)

### Trusted publishing, from the second version on

GitHub Actions proves to npm which repository, workflow and environment a job runs in, with a short-lived
OIDC token, and npm accepts a publish from the one that was registered. No npm token exists anywhere.
([Trusted publishing for npm packages](https://docs.npmjs.com/trusted-publishers))

What it needs:

- npm CLI 11.5.1 or later and Node.js 22.14.0 or later. The publishing job uses the npm that comes with
  Node.js 26 (11.21.3 with Node.js 26.15.1) and does not install another one.
- A GitHub-hosted runner (self-hosted runners are not supported) and `id-token: write` on the publishing
  job.
- `repository.url` in `package.json` "must exactly match your GitHub repository". It is
  `git+https://github.com/Uno-Takashi/animal-loader-spinner.git`; `tests/package.test.ts` holds it there.
- The workflow file name registered on npm has to be the one npm sees for the run. npm's documentation says
  only this about which file that is: when a workflow reaches the publish command through `workflow_call`,
  or is started with `workflow_dispatch`, "validation checks the calling workflow's name instead of the
  workflow that actually contains the publish command". So the publish step stays in `package-release.yml`
  itself and the run is started by the tag and nothing else, which leaves one file name in play. The page
  does not state that a run started by a tag is matched on that file, but it works: the owner's package
  `mirabox-streamdock-plugin-skills` published its 0.2.0 this way on 2026-12-25 (a `v*` tag, the publish
  step in the tagged workflow file, the environment `npm`, no token), with provenance.
- That file is not renamed. "Existing trusted publisher connections cannot be changed": a new file name
  means deleting the trusted publisher and creating it again.

The fields on npmjs.com (the package's **Settings**, **Trusted publishing**, **GitHub Actions**), with this
repository's values:

| Field                | Value                                                               |
| -------------------- | ------------------------------------------------------------------- |
| Organization or user | `Uno-Takashi`                                                       |
| Repository           | `animal-loader-spinner`                                             |
| Workflow filename    | `package-release.yml` (the file name only, not the path)            |
| Environment name     | `npm`                                                               |
| Allowed actions      | `npm stage publish` is always allowed; also allow **`npm publish`** |

- "All fields are case-sensitive and must be exact", and "npm does not verify your trusted publisher
  configuration when you save it": a mistake shows only when the workflow publishes.
- **A new configuration expires after 2 days without a publish.** "A newly created trusted publisher
  configuration must complete its first successful publish within 2 days." After that it "can no longer be
  used or edited" and has to be deleted and created again. The version published by hand does not use it,
  so the configuration is created right before the tag of the _second_ version, not earlier.
- **Allowed actions.** A configuration created after 2026-09-03 allows only `npm stage publish` unless
  `npm publish` is also selected. `Package / Release` runs `npm publish`, so that box has to be ticked. The
  human check in this design is the GitHub environment `npm` (a required reviewer approves the job before
  it runs).
- **The stage-only alternative.** Leave `npm publish` unticked, and change the workflow's publish step to
  `npm stage publish`. Each release then waits on npm, not on GitHub: the owner reviews the staged version
  and approves it with two-factor authentication, on the package's **Staged Packages** tab on npmjs.com or
  with `npm stage approve <stage-id>` (`npm stage list`, `npm stage view` and `npm stage download` show
  what is waiting). It needs npm CLI 11.15.0 or later.
  ([Staged publishing](https://docs.npmjs.com/staged-publishing)) This is what npm sets by default. Two
  things are not in npm's documentation and would have to be tried first: whether `npm stage publish`
  accepts the path of a tarball as `npm publish` does, and whether a staged version counts as the "first
  successful publish" that keeps a new configuration from expiring.
- The command-line form, for reference (npm 11.15.0 or later, account-level 2FA):
  `npm trust github animal-loader-spinner --file package-release.yml --repo Uno-Takashi/animal-loader-spinner --env npm --allow-publish`.
  The `npm trust` page says the registry supports one configuration per package and the trusted publishing
  page says up to ten; the website flow is the one that shows every option.

### Provenance

"When you publish using trusted publishing from GitHub Actions or GitLab CI/CD, npm automatically generates
and publishes provenance attestations for your package", when the repository and the package are public.
`package.json` needs a public `repository` "that matches (case-sensitive) where you are publishing with
provenance from".
([Trusted publishing](https://docs.npmjs.com/trusted-publishers),
[Generating provenance statements](https://docs.npmjs.com/generating-provenance-statements))

`publishConfig` in `package.json` holds `"access": "public"` and nothing else. It does not hold
`"provenance": true`: provenance comes on its own from the workflow, and with that key a publish from a
person's computer fails, which is how the first version is published. `tests/package.test.ts` checks it.

### Two-factor authentication and tokens

- Publishing needs two-factor authentication on the account, or a granular token that bypasses it.
  A package's **Publishing access** setting has two values: "Require two-factor authentication or a granular
  access token with bypass 2fa enabled" (the default for a new package) and "Require two-factor
  authentication and disallow tokens" (recommended by npm).
  ([Requiring 2FA for package publishing](https://docs.npmjs.com/requiring-2fa-for-package-publishing-and-settings-modification))
- "The 'disallow tokens' setting only affects traditional token authentication. Your trusted publishers
  will continue to work normally, as they use OIDC tokens."
  ([Trusted publishing](https://docs.npmjs.com/trusted-publishers)) So the stricter value is set once the
  workflow has published a version.
- Tokens are on their way out, which is why this repository has none. Classic tokens were revoked on
  2025-12-09, and `npm login` now gives a session that lasts two hours
  ([GitHub changelog, 2025-12-09](https://github.blog/changelog/2025-12-09-npm-classic-tokens-revoked-session-based-auth-and-cli-token-management-now-available/)).
  Granular tokens that can write live 90 days at most
  ([GitHub changelog, 2025-09-29](https://github.blog/changelog/2025-09-29-strengthening-npm-security-important-changes-to-authentication-and-token-management/)).
  And "the ability to publish new package versions directly with a granular access token will be removed in
  January 2027" ([About access tokens](https://docs.npmjs.com/about-access-tokens)).

## The owner's one-time steps

In this order. Each step says what it is for.

### 1. The npm account

Turn on two-factor authentication on the npm account that will own `animal-loader-spinner`
([Configuring two-factor authentication](https://docs.npmjs.com/configuring-two-factor-authentication)).
Without it npm refuses the first publish, and `npm trust` does not work.

### 2. The GitHub environment `npm`

Repository **Settings**, **Environments**, **New environment**, name `npm`. Then:

- **Required reviewers**: the owner. The publishing job then waits for an approval on the run's page.
- **Deployment branches**: choose **Selected branches and tags**, then **Add deployment branch or tag
  rule**, ref type **Tag**, name pattern `v*`. A job that runs from anything but a version tag cannot use
  the environment.
- Leave **Prevent self-review** off. The tag is pushed with the owner's credentials, and with it on, the
  person who started a run cannot approve it.

The same from the command line, and the commands that show what is set, are in
[`.github/AGENTS.md`](../.github/AGENTS.md) ("One-time repository settings").

Create it before the first tag is pushed. "Running a workflow that references an environment that does not
exist will create an environment with the referenced name", and that environment "will not have any
protection rules": the publishing job would then run with nobody approving it.

([Managing environments for deployment](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments))
The trusted publisher of step 5 names this environment. npm's page describes the field in one line ("If
using GitHub environments for deployment protection") and does not say how it is matched; GitHub puts the
job's environment into the token npm reads, so a publish from a job outside the environment is expected to
be refused. That has not been tried here. What is certain is GitHub's side: the publishing job declares
`environment: npm`, so it does not start without the approval.

### 3. The first publish, by hand

When: after the release pull request for `0.1.0` (version, changelog section, README) is merged and
`Storybook / Deploy` has finished on `main`, and before the tag `v0.1.0` is pushed.

On the host, at the repository root, on the release commit with nothing else in the tree:

```bash
git switch main && git pull --ff-only
git status --porcelain                    # must print nothing
git log -1 --format='%h %s'               # the release commit
```

In the Dev Container (`devcontainer exec --workspace-folder . bash`), build, check and pack:

```bash
pnpm install --frozen-lockfile
pnpm run build
pnpm run check:size && pnpm run check:package
rm -rf .captures/release && mkdir -p .captures/release
pnpm pack --pack-destination .captures/release
pnpm run check:pack --tarball .captures/release/animal-loader-spinner-0.1.0.tgz
pnpm run check:consumer --tarball .captures/release/animal-loader-spinner-0.1.0.tgz
npm view animal-loader-spinner version         # must fail with E404: the name is still free
```

Still in that shell, publish the tarball that was just checked:

```bash
npm login                                 # prints a link to npmjs.com: open it in a browser, sign in, confirm with 2FA
npm publish .captures/release/animal-loader-spinner-0.1.0.tgz --access public
npm logout
```

- `--access public` is the default for an unscoped package and is written out so that the command says what
  it does ([npm publish](https://docs.npmjs.com/cli/v12/commands/npm-publish/)).
- Do not add `--provenance`: it fails outside a supported CI system.
- Publishing a tarball runs none of the package's scripts, and `.captures/` is ignored by git.
- `npm login` saves its session to the `.npmrc` of the user it runs as, here the container's, and
  `npm logout` ends that session everywhere
  ([npm login](https://docs.npmjs.com/cli/v12/commands/npm-login/)). Left alone it lasts two hours.

Then check it ([How to verify a release](#how-to-verify-a-release)), and let the release go on: the tag
`v0.1.0` is pushed, and the publishing job of `Package / Release` waits for the owner's approval of the
deployment to `npm` like any other (step 2). Once approved it finds `0.1.0` on npm, does not publish again,
and creates the GitHub release with the tarball and the changelog section. The run also says, as a notice
or a warning on its page, whether the tarball it packed is byte for byte the file on npm. (In the Dev
Container, two separate clones of the same commit pack to the same bytes; whether the runner's build does
too is what that line reports.)

### 4. Nothing, until the second version is ready

Do not create the trusted publisher yet. It would expire two days later, unused.

### 5. The trusted publisher, right before the second version's tag

When the release pull request of the second version is merged and the tag is about to be pushed, create the
trusted publisher on npmjs.com with the values in the table under
[Trusted publishing](#trusted-publishing-from-the-second-version-on), `npm publish` allowed. Then let the
tag be pushed and approve the deployment to `npm` on the run's page. If two days pass first, delete the
configuration and create it again.

### 6. After the first version published by the workflow

1. Check that the version has provenance ([How to verify a release](#how-to-verify-a-release)).
2. Set the package's **Settings**, **Publishing access**, to "Require two-factor authentication and
   disallow tokens". From then on nothing but the workflow, or the owner with 2FA, can publish.

### Every version after that

The owner answers the question "push the tag?" and approves the deployment to `npm` on the run's page.

## How to verify a release

`<V>` is the version, for example `0.1.0`.

```bash
npm view animal-loader-spinner@<V> version dist.tarball dist.shasum
npm view animal-loader-spinner dist-tags.latest            # <V>
npm view animal-loader-spinner@<V> dist.attestations       # nothing for 0.1.0 (published by hand); from the second version on,
                                                      # a url and provenance: { predicateType: 'https://slsa.dev/provenance/v1' }
sha1sum .captures/release/animal-loader-spinner-<V>.tgz    # equals dist.shasum, when the tarball was packed here
```

The GitHub release, once the workflow has run (`gh` on the host):

```bash
gh release view v<V> --json name,isDraft,isPrerelease,assets --jq '{name, isDraft, isPrerelease, assets: [.assets[].name]}'
dir="$(mktemp -d)" && gh release download v<V> --dir "$dir" && sha1sum "$dir"/*.tgz   # equals dist.shasum
```

Neither a draft nor a pre-release, one asset `animal-loader-spinner-<V>.tgz`, and its SHA-1 is the one npm
reports. For a version published by hand the two files were packed apart and may differ; the run says
which it is.

npm may need a few minutes before it shows a version it has accepted ("Your package is being processed and
may take a few minutes to become available"). Repeat the commands before calling it a failure.

Signatures and provenance, in a new directory outside the repository. Use npm there, not pnpm: under the
repository's release-age rule pnpm refuses a version that was published minutes ago.

```bash
dir="$(mktemp -d)" && cd "$dir" && npm init -y >/dev/null
npm install --ignore-scripts animal-loader-spinner@<V> react react-dom
npm audit signatures
npm audit signatures --json --include-attestations | jq -r '.verified[] | select(.name == "animal-loader-spinner") | .attestations.url'
node -e 'const { renderToString } = require("react-dom/server"); const { createElement } = require("react"); const { LeopardGeckoSpinner } = require("animal-loader-spinner"); console.log(renderToString(createElement(LeopardGeckoSpinner)).length, "characters")'
```

`npm audit signatures` checks the registry's signature of every installed package and "will also verify the
provenance attestations of downloaded packages"
([npm audit](https://docs.npmjs.com/cli/v12/commands/npm-audit/),
[Verifying registry signatures](https://docs.npmjs.com/verifying-registry-signatures)). Its summary counts
every installed package together ("4 packages have verified registry signatures", "3 packages have verified
attestations"), and React has attestations of its own, so the count does not say whether `animal-loader-spinner` is
among them. The line after it does: it prints the attestation's URL when `animal-loader-spinner` itself is
verified, and nothing for a version published by hand.

Then open <https://www.npmjs.com/package/animal-loader-spinner> and look at the page itself: the picture shows,
the links open, the install commands are there, and the "not on npm yet" note is gone. Whether npmjs.com
rewrites relative links is not in npm's current documentation, which is why the README has none.

## If a version is broken

Do not unpublish it, and do not move its tag. Publish the fix as the next patch version, and mark the broken
one so that people installing it are told:

```bash
npm deprecate animal-loader-spinner@<V> "Broken: <what is wrong>. Use <next version> or later."
```

`npm deprecate` is the owner's to run (it needs the npm session). The version stays installable, and the
message is shown whenever it is downloaded and on the package's page
([npm Unpublish Policy](https://docs.npmjs.com/policies/unpublish),
[npm deprecate](https://docs.npmjs.com/cli/v12/commands/npm-deprecate/)).

## The catalog on GitHub Pages

The second public target is the catalog, <https://animal-loader-spinner.u-not.app/>: the Storybook
with every species, which `homepage` in `package.json` and the README's first link point at.

- `Storybook / Deploy` (`.github/workflows/storybook-deploy.yml`) builds and deploys it on every push to
  `main` that touches `src/`, `.storybook/`, `package.json`, the lockfile or the build configuration, and
  can be started by hand. A tag does not start it.
- Merging a release pull request changes `package.json`, so the catalog is redeployed from the release
  commit. A release waits for that run before the tag, so that the catalog shows what the version contains.
- The one-time setting is the Pages source (GitHub Actions); it is in `.github/AGENTS.md`, "One-time
  repository settings".
- The domain is set in the repository's settings (Pages, "Custom domain"); a deployment by workflow needs no
  `CNAME` file. The former address, `https://uno-takashi.github.io/animal-loader-spinner/`, redirects to it.
- The README's picture, `docs/images/gallery.png`, is not on Pages. It is a file on `main`, referenced as
  `https://raw.githubusercontent.com/Uno-Takashi/animal-loader-spinner/main/docs/images/gallery.png`, so that
  the URL in an already published README keeps working. Do not move or rename it. To take it again after
  the first species of the catalog changed:

  ```bash
  pnpm run build-storybook
  pnpm run capture --story gallery--all-species --args perPage:999 --out docs/images --name gallery --no-video --viewport 1280x800
  ```
