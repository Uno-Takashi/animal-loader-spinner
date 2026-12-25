---
name: open-pull-request
description: Use when asked to open or send a animal-loader-spinner PR ("open a PR", "send a PR", "PR を作って", "PR を出して", "プルリクにして"), to attach images or videos to a PR, or to refresh a PR's artifacts after new commits. Covers GitHub Flow branch, gates.sh, Conventional Commits, a self-contained body, and GitHub pull request artifacts (Screenshots, Verification report) published with scripts/artifact.py.
---

# Open pull request (animal-loader-spinner)

The steps for turning a change into a PR against `main`. GitHub Flow, with small PRs.
**Every PR must have an image or a video attached.** They go in the PR's artifacts (GitHub's
[pull request artifacts](https://docs.github.com/en/pull-requests/reference/pull-request-artifacts), in
public preview), and the 1–3 key ones are also pasted into the body.

| §   | Stage             | What to do                                                                                  |
| --- | ----------------- | ------------------------------------------------------------------------------------------- |
| 1   | Branch            | Branch off `main` as `feature/*`, `fix/*`, `chore/*`, `docs/*` or `ci/*`                    |
| 2   | Change and commit | Run the checks as you go, and commit with Conventional Commits                              |
| 3   | Verification      | Rerun `gates.sh` on the committed state. Capture images and videos                          |
| 4   | PR                | Push and `gh pr create`. The body uses the template's sections and can be judged on its own |
| 5   | Artifacts         | Upload with `scripts/artifact.py publish` and paste into the body                           |
| 6   | After pushing     | Watch CI. If you add commits, redo §3 and §5                                                |

Run the commands inside the Dev Container (`devcontainer exec --workspace-folder . <command>`).

## 1. Branch

- Branch off `main`. Never commit directly to `main`. Names are lowercase kebab-case.
- One PR does one thing (add one species, add one workflow, write one spec).

## 2. Change and commit

- Conventional Commits. The scope shows what was touched (`feat(spinner): …`, `docs(spec): …`, `ci: …`).
  Write the summary in English.
- Use `git status` to keep unintended changes out. Do not commit images or videos captured as evidence (keep
  them outside the repository).

## 3. Verification

```bash
W=<scratchpad>/pr                      # working directory (outside the repository)
G="$W/gates-$(git rev-parse --short HEAD)-$(date +%H%M%S)"
GATES_LOG_DIR="$G" .claude/skills/open-pull-request/scripts/gates.sh   # sections: repo package
cat "$G/summary.md"
```

- Use results that were **run on the committed state (a clean working tree)**. Do not upload with a FAIL
  left in. `SKIP` does not count as passing (CI covers it).
- What to capture:
  - A PR that adds or changes a spinner: for color and for mono, the motion (webm) and a still.
  - A PR that changes nothing on screen (CI, development environment, specs): an image that shows what was
    verified (the table of checks, a view of generated files, a view of the document).

## 4. Open the PR

```bash
git push -u origin <branch>
gh pr create --base main --title "<same form as the main commit>" --body-file "$W/body.md"
```

Write the body with the sections of `.github/PULL_REQUEST_TEMPLATE.md`. **Make the body enough to judge the
PR on its own.** Artifacts are visible only to people who have enabled the feature preview (Pull Request
Artifacts).

- Always include in the body: the reason for the change, the one-line verification conclusion, and what was
  not verified.
- Artifacts cannot be uploaded without a PR. Create the PR first, upload, then finish the body with
  `gh pr edit <PR> --body-file`.

## 5. Artifacts

Once, at the start, run `gh extension install github/gh-pr-artifact` (in the Dev Container, `post-create.sh`
installs it).

```bash
S=.claude/skills/open-pull-request/scripts/artifact.py
python3 "$S" publish <PR> "Screenshots" "$W/screenshots.md"      # attach the ./ images and videos and upload
python3 "$S" publish <PR> "Verification report" "$W/report.md"
python3 "$S" links <PR>                                          # link lines to paste into the body
python3 "$S" retag <PR> [name...]                                # same content, tie the version to the current head
```

`publish` attaches the images and videos in the Markdown that start with `./`, fills in their URLs, and
finally prints
`{"artifact": <URL>, "assets": {"./x.png": "https://github.com/user-attachments/assets/<id>"}}`.
Use these URLs for the images pasted into the body.

| Name                | When                       | Contents                                                       |
| ------------------- | -------------------------- | -------------------------------------------------------------- |
| Screenshots         | Every PR                   | Images and videos (color and mono for a spinner), Not captured |
| Verification report | PRs that change code or CI | The `gates.sh` table, test counts, Left to CI, Not verified    |

- Write a video as `![description](./x.webm)` in **a paragraph of its own** (it becomes a player; the
  `<video>` tag cannot be used).
- Names may use letters, digits, spaces, `.`, `-` and `_`. Write links as absolute URLs.
- This is a public repository, so write on the assumption that anyone can see it. Do not include secrets or
  personal information.
- Up to 50 attachments per upload; images up to 10 MB, videos up to 100 MB.

## 6. After pushing

- Watch CI with `gh pr checks <PR> --watch`. If it fails, fix it, commit and push.
- After pushing, bring the artifacts in line with the current head. For the Verification report, rerun §3
  and upload it again. For Screenshots, recapture if the content changed; if not, run
  `artifact.py retag <PR> Screenshots`.
