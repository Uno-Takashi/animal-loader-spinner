# Pending security updates

Find the vulnerabilities that are installed, and take in every fix that exists and is not in yet.

## 1. Enumerate

**Dependabot alerts and security updates are enabled** (since 2026-12-26). When a fixed version exists,
Dependabot opens a PR for it by itself, one per package, without waiting for the weekly run or the
`cooldown`. Investigate and merge it like every Dependabot PR (§2 of the skill). GitHub knows only what is
in its advisory database and dependency graph, so the local audit is still run beside it.

```bash
# container (reads the lockfile)
pnpm audit                  # everything installed here
pnpm audit --prod           # what a consumer would install with the package: must report nothing
```

```bash
# host. GitHub's side: is it enabled, and if so what is open
gh api "repos/Uno-Takashi/animal-loader-spinner/dependabot/alerts?state=open&per_page=100" --paginate \
  -q '.[] | [.number, .security_advisory.severity, .dependency.package.name,
             .security_vulnerability.vulnerable_version_range,
             (.security_vulnerability.first_patched_version.identifier // "no fix"),
             .dependency.scope, .security_advisory.ghsa_id] | @tsv' \
  > .maintenance/alerts.tsv 2> .maintenance/alerts.err; echo "exit=$?"
gh api repos/Uno-Takashi/animal-loader-spinner -q '.security_and_analysis | to_entries[] | "\(.key)=\(.value.status)"'
gh api "repos/Uno-Takashi/animal-loader-spinner/code-scanning/alerts?state=open&per_page=100" -q 'length'
gh api "repos/Uno-Takashi/animal-loader-spinner/secret-scanning/alerts?state=open" -q 'length'
```

- **"Disabled" is not "zero".** Only `exit=0` makes `alerts.tsv` a list (an empty file is then zero open
  alerts). With another exit status the file is not a count: `alerts.err` says why.
  `Dependabot alerts are disabled for this repository. (HTTP 403)` means disabled. Report it as "disabled",
  never as "0 alerts", and tell the owner that someone turned them off (a
  repository setting: the owner's decision, not this skill's). Ignore the hint about a missing token scope
  that `gh` prints with it; do not change the token.
- **`pnpm audit --prod` must be empty**, because `dependencies` is empty and React is a peer. A finding
  there means a runtime dependency crept in, which is a defect of its own: stop and **ask**.
- Set the two lists side by side. A package in one and not in the other is itself
  a finding to report (GitHub's dependency graph reads the second document of `pnpm-lock.yaml`). Dismissed
  alerts (`state=dismissed`) are only re-read: does the reason still hold? Never reopen or dismiss.
- Code scanning (CodeQL): report the open alerts. They are about this repository's own code: propose a
  separate piece of work.
- Secret scanning: any open alert stops the run. Tell the user; never print the value.

## 2. Why it is pending

| State                                             | How to tell                                                                      | What to do                                                  |
| ------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| A Dependabot PR is open                           | Search the PRs for the package                                                   | SKILL.md §2. Nothing here                                   |
| A fix exists inside the range the parent asks for | `pnpm why <name>`: the parent's range includes the fix; only the lockfile is old | §4 A                                                        |
| A fix exists, the parent asks for an older range  | The parent's range excludes the fix                                              | §4 B, then C                                                |
| A fix exists, this repository caps it             | A pinned range in `package.json`, an `overrides` entry                           | §4 D                                                        |
| The fix is under a day old                        | `depdiff.sh npm` shows when it was published                                     | Wait for the next run. Urgent: **ask** (§4, last paragraph) |
| The fix is a pre-release only, or there is none   | The advisory names no patched version                                            | §5                                                          |

## 3. Does it reach anything

This sets the urgency and the wording of the report, not whether to fix (fix whatever can be fixed).

1. **Where it lands** ([investigation.md](investigation.md), "How deep"): builds `dist/` (its input is this
   repository's own source, but a hijacked build tool reaches every consumer), builds the catalog (the
   public Pages site), or only the development machine and CI (the Storybook dev server on port 6006 is
   forwarded from the container; tests; lint).
2. **Is the vulnerable function used**, by this repository or by the parent that brings it?
3. **Can an attacker send it input?**

"Not used, so safe" needs the words searched for and the scope searched. Unknown counts as "can be reached".

## 4. Fix

Take the first of these that removes the vulnerable version: the smallest change.

```bash
# host
git switch -c fix/<name>-<the end of the GHSA id> origin/main
```

- **A. Inside the lockfile.** The ranges stay, only the resolution moves:
  `pnpm update <name> --depth Infinity --lockfile-only && pnpm install --frozen-lockfile` (container). Check
  `git diff package.json`: for a direct dependency pnpm may rewrite the range. Never `pnpm audit --fix` (it
  raises everything at once and writes overrides).
- **B. Raise the parent**, when the parent's newer version asks for the fix. That is an update of the
  parent: investigate it.
- **C. Force the fix with an override**, in `pnpm-workspace.yaml`:

  ```yaml
  overrides:
    "<name>@<vulnerable range>": ">=<fixed> <<next major>" # 0.x: the next minor, e.g. ">=0.28.1 <0.29"
  ```

  The right side always has an upper bound (without one pnpm resolves to a major nobody asked for). The left
  side names only the vulnerable range. The fix must be inside the major the parent asks for; if not, go
  back to B or to §5. An override that a parent's update has made unnecessary is removed, in its own PR.

- **D. Lift this repository's own cap.** A cap has a reason: find the commit that added it
  (`git log -S'<the line>' -- package.json .github/dependabot.yml pnpm-workspace.yaml`). If the reason still
  holds, do not lift it: §5.

After the fix, in the container:

```bash
.claude/skills/maintenance/scripts/depdiff.sh lock origin/main    # only what was aimed at moved
pnpm audit && pnpm audit --prod                                   # the finding is gone
pnpm why <name>                                                   # no vulnerable version is left
```

Everything that moved gets the investigation. **Read the fixing commit and say in the PR what it fixes and
how.** Run the gates (SKILL.md, "How the gates are used"). Open the PR by the skill `open-pull-request`,
titled `fix(deps): <name> <old> -> <new> (<GHSA id>)`. Its body says: the vulnerability (id, severity,
affected range, summary), where it lands and whether it reaches anything (§3), why it was pending (§2) and
which fix was chosen, the investigation record, the audit before and after. Merge when every check is
green; the next vulnerability starts from the new `origin/main`.

A fix that is under a day old is refused by `minimumReleaseAge`. Waiting for the next run is the default.
When it cannot wait, **ask**; on yes, add exactly that `name@version` to `minimumReleaseAgeExclude` in
`pnpm-workspace.yaml` in the same PR, with a comment saying which advisory, and remove the entry in the
next run (`pins.sh` warns for as long as the list is not empty).

## 5. What cannot be fixed

No fix, a pre-release only, a cap that must stay, or a fix on the far side of a major. **Do not force it in.**

1. Write the estimate of §3.
2. Look for a mitigation (a setting that avoids the vulnerable function, a different parent). If it means
   changing code or configuration, propose it to the user before making a PR.
3. Report it: package, severity, where it lands, why it cannot be fixed, and what to watch for
   ("goes in by A once <name> <version> is released"). A high or critical one in something that builds
   `dist/`: stop and **ask**. Never write the way to exploit it anywhere public.

Nothing is dismissed. What is left is where the next run starts.
